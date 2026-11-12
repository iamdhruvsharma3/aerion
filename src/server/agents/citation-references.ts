import { createHash } from "node:crypto";
import { z } from "zod";
import {
  citationSchema,
  findingSchema,
  reportSchema,
  type Citation,
} from "../../lib/agents/schema";
import { HttpError } from "../http";

// Model-facing references resolve to exact, already-read text. Persisted reports and
// proposals still use ordinary citations and pass the existing evidence validators.
const referenceSchema = z.object({ citationRef: z.string().min(1).max(80) }).strict();
export const modelCitationSchema = z.union([referenceSchema, citationSchema]);
export const modelCitationsSchema = z.array(modelCitationSchema).max(20);
export const referencedReportSchema = reportSchema.extend({
  findings: z
    .array(findingSchema.extend({ citations: z.array(modelCitationSchema).max(12) }))
    .max(60),
});

export class CitationReferences {
  private readonly citations = new Map<string, Citation>();
  constructor(private readonly runId: string) {}

  passages(sourceId: string, page: number, text: string) {
    const passages: (Citation & { citationRef: string })[] = [];
    // Overlap keeps short identity/contact blocks readable in a single citation.
    for (let offset = 0; offset < text.length; offset += 1000) {
      const citation = citationSchema.parse({
        sourceId,
        page,
        quote: text.slice(offset, offset + 1200),
      });
      const citationRef = `cite_${createHash("sha256")
        .update(JSON.stringify([this.runId, citation]))
        .digest("hex")
        .slice(0, 24)}`;
      this.citations.set(citationRef, citation);
      passages.push({ citationRef, ...citation });
      if (offset + 1200 >= text.length) break;
    }
    return passages;
  }

  resolve(value: z.infer<typeof modelCitationSchema>): Citation {
    if (!("citationRef" in value)) return value;
    const citation = this.citations.get(value.citationRef);
    if (!citation)
      throw new HttpError(
        422,
        "Unknown citationRef. Use only a reference returned by this run's inspected passages; do not invent or reuse another run's reference.",
      );
    return { ...citation };
  }

  report(raw: unknown) {
    const report = referencedReportSchema.parse(raw);
    return reportSchema.parse({
      ...report,
      findings: report.findings.map((finding) => ({
        ...finding,
        citations: finding.citations.map((citation) => this.resolve(citation)),
      })),
    });
  }
}
