import { describe, expect, it } from "vitest";
import { CitationReferences } from "./citation-references";
import { validateCitations, validateProposedFacts } from "./evidence";
import type { AgentReport, ProposalAction } from "../../lib/agents/schema";

const sourceId = "10000000-0000-4000-8000-000000000003";
const otherId = "10000000-0000-4000-8000-000000000004";
const text = "Fictional Research Co\nAirbus A321neo wanted for lease.\nEmail: desk@example.com";
const report: AgentReport = { summary: "Fictional evidence test", findings: [], limitations: [] };

describe("Run-scoped discovery citation references", () => {
  it("resolves report references to immutable exact passages, including whitespace, and revalidates the source", () => {
    const refs = new CitationReferences("run-a");
    const [passage] = refs.passages(sourceId, 1, text);
    const result = refs.report({
      ...report,
      findings: [
        {
          title: "Published demand",
          detail: "Fictional represented demand needs qualification.",
          severity: "review",
          citations: [{ citationRef: passage.citationRef }],
        },
      ],
    });
    expect(result.findings[0].citations).toEqual([{ sourceId, page: 1, quote: text }]);
    const sources = [{ id: sourceId, pages: [{ page: 1, text }] }];
    expect(() => validateCitations(result.findings[0].citations, sources)).not.toThrow();
    expect(() =>
      validateCitations(result.findings[0].citations, [
        { id: sourceId, pages: [{ page: 1, text: "Changed source" }] },
      ]),
    ).toThrow(/citation/);
    result.findings[0].citations[0].quote = "Changed result";
    expect(refs.resolve({ citationRef: passage.citationRef }).quote).toBe(text);
  });
  it("rejects unseen references and references copied from another run, even for the same source", () => {
    const a = new CitationReferences("run-a"),
      b = new CitationReferences("run-b");
    const [passage] = a.passages(sourceId, 1, text);
    b.passages(sourceId, 1, text);
    expect(() => a.resolve({ citationRef: "invented" })).toThrow(/Unknown citationRef/);
    expect(() => b.resolve({ citationRef: passage.citationRef })).toThrow(/Unknown citationRef/);
  });
  it("returns bounded continuous windows without replacing or stitching source text", () => {
    const refs = new CitationReferences("run-a");
    const long = `${"x".repeat(1100)}\nFictional Research Co\nAirbus A321neo wanted\n${"y".repeat(1700)}`;
    const passages = refs.passages(sourceId, 1, long);
    expect(passages.length).toBeGreaterThan(1);
    for (const p of passages) {
      expect(p.quote.length).toBeLessThanOrEqual(1200);
      expect(long).toContain(p.quote);
    }
    expect(passages.at(-1)?.quote.endsWith("y")).toBe(true);
    expect(refs.passages(sourceId, 1, "")).toEqual([]);
  });
  it("preserves single-source and literal-identity guards after reference resolution", () => {
    const refs = new CitationReferences("run-a");
    const [primary] = refs.passages(sourceId, 1, text);
    const [secondary] = refs.passages(otherId, 1, "Fictional Actual Client\nUnrelated contact");
    const action: ProposalAction = {
      type: "lead",
      sourceId,
      resultId: otherId,
      values: {
        side: "Buyer",
        basis: "Stated demand",
        organization: "Fictional Research Co",
        aircraftModel: "Airbus A321neo",
        contactName: null,
        email: null,
        phone: null,
        geography: null,
        summary: "Fictional research demand only.",
      },
    };
    const resolve = (ref: string) => refs.resolve({ citationRef: ref });
    expect(() => validateProposedFacts(action, [resolve(primary.citationRef)])).not.toThrow();
    expect(() =>
      validateProposedFacts(action, [resolve(primary.citationRef), resolve(secondary.citationRef)]),
    ).toThrow(/Every lead citation/);
    expect(() =>
      validateProposedFacts(
        { ...action, values: { ...action.values, organization: "Invented Client" } },
        [resolve(primary.citationRef)],
      ),
    ).toThrow(/organization: Invented Client/);
  });
});
