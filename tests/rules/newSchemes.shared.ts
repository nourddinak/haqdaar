import { describe, it, expect } from "vitest";
import { evaluate } from "@/lib/engine/evaluate";
import type { Answers } from "@/lib/answers";
import type { Scheme } from "@/lib/rules/types";

/** A worker in their thirties who clears every criterion of every scheme in this batch. */
export const YOUNG_WORKER: Answers = {
  ageYears: 30,
  monthlyHouseholdIncomeInr: 9000,
  landOwnedAcres: 2,
  rationCard: "priority",
  maritalStatus: "married",
  hasDisability: false,
  disabilityPercent: null,
  alreadyReceivesGovernmentPension: false,
  stateCode: "BR",
};

/** Government domains, plus PFRDA — the statutory regulator that administers APY. */
const OFFICIAL = /^https:\/\/([a-z0-9-]+\.)*((gov|nic)\.in|pfrda\.org\.in)\//;

/** The baseline for every scheme: a source, documents, an office, a rejection reason. */
export function itHasTheBasics(scheme: Scheme) {
  it("cites at least one official source with a check date", () => {
    expect(scheme.sources.length).toBeGreaterThan(0);
    for (const s of scheme.sources) {
      expect(s.url).toMatch(OFFICIAL);
      expect(s.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("lists documents, an office, and at least one known rejection reason", () => {
    expect(scheme.documents.length).toBeGreaterThan(0);
    expect(scheme.office.length).toBeGreaterThan(0);
    expect(scheme.commonRejections.length).toBeGreaterThan(0);
  });
}

/**
 * Both edges of an entry-age band: the lower edge has a two-year reach band (a 16-year-old
 * will be 18), the upper edge has none (nobody gets younger).
 */
export function itEnforcesAgeBand(
  scheme: Scheme,
  criterionId: string,
  min: number,
  max: number,
  base: Answers = YOUNG_WORKER,
) {
  const outcome = (ageYears: number) => evaluate({ ...base, ageYears }, [scheme])[0];

  describe(`entry age ${min}–${max}`, () => {
    it(`passes exactly at ${min} and exactly at ${max}`, () => {
      expect(outcome(min).failed).not.toContain(criterionId);
      expect(outcome(max).failed).not.toContain(criterionId);
    });

    it(`fails one year either side (${min - 1}, ${max + 1})`, () => {
      expect(outcome(min - 1).failed).toContain(criterionId);
      expect(outcome(max + 1).failed).toContain(criterionId);
    });

    it(`is a near miss just under ${min}, and not eligible below the reach band`, () => {
      expect(outcome(min - 2).outcome).toBe("near_miss");
      expect(outcome(min - 3).outcome).toBe("not_eligible");
    });

    it(`is not eligible above ${max} — there is no reach band on the way out`, () => {
      expect(outcome(max + 1).outcome).toBe("not_eligible");
      expect(outcome(max + 10).outcome).toBe("not_eligible");
    });
  });
}
