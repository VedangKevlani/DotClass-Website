import { describe, expect, it } from "vitest";
import { APPROVED_FIREBASE_SPEC } from "./helpers/approved-spec";
import { exists, parseJson, readJson, readText } from "./helpers/repository";

const firebase = readJson("firebase.json");
const hosting = (firebase.hosting ?? {}) as Record<string, unknown>;
const rewrites = (hosting.rewrites ?? []) as Array<Record<string, unknown>>;
const headers = (hosting.headers ?? []) as Array<{
  source: string;
  headers: Array<{ key: string; value: string }>;
}>;

function normalizeHeaderRules(rules: typeof headers) {
  return rules
    .map((rule) => ({
      source: rule.source,
      headers: [...(rule.headers ?? [])].sort((a, b) => a.key.localeCompare(b.key)),
    }))
    .sort((a, b) => a.source.localeCompare(b.source));
}

describe("approved Firebase production configuration", () => {
  it("surfaces malformed JSON with its repository path", () => {
    expect(() => parseJson("firebase.json", "{")).toThrowError(
      /Malformed JSON at firebase\.json:/,
    );
  });

  it("allows only the Hosting top-level schema and publishes dist", () => {
    expect(exists("firebase.json"), "firebase.json must be added").toBe(true);
    expect(Object.keys(firebase).sort()).toEqual(
      [...APPROVED_FIREBASE_SPEC.allowedFirebaseTopLevelKeys],
    );
    expect(hosting.public).toBe(APPROVED_FIREBASE_SPEC.hostingPublicDirectory);
  });

  it("uses the exact approved SPA rewrite", () => {
    expect(rewrites).toEqual([APPROVED_FIREBASE_SPEC.spaRewrite]);
  });

  it("has no committed project binding", () => {
    expect(exists(".firebaserc"), "No Firebase project alias may be committed").toBe(false);
  });

  it("uses exact normalized security and cache policies", () => {
    expect(normalizeHeaderRules(headers)).toEqual(
      normalizeHeaderRules(APPROVED_FIREBASE_SPEC.headers.map((rule) => ({
        source: rule.source,
        headers: [...rule.headers],
      }))),
    );
  });

  it("requires a manual Spark-plan verification checklist", () => {
    const runbook = readText("docs/FIREBASE-PRODUCTION-RUNBOOK.md");
    expect(runbook).toMatch(/manual.*Spark plan|Spark plan.*manual/is);
    expect(runbook).toMatch(/verify.*billing|billing.*verify/is);
    expect(runbook).toMatch(/no billable services|must not enable.*billable/is);
    expect(runbook).toContain(
      "firebase deploy --only hosting --project <confirmed-id>",
    );
    expect(runbook).toMatch(/quota.*warning|warning.*quota|Spark.*quota.*exceed/is);
    expect(runbook).toMatch(/client-only.*SEO|SEO.*client-only/is);
    expect(runbook).toMatch(/soft-404.*HTTP 200|HTTP 200.*soft-404/is);
    expect(runbook).toMatch(/do not execute.*automatically|run.*manually/is);
  });
});
