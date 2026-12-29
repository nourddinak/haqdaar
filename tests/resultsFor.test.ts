import { describe, it, expect, vi, afterEach } from "vitest";
import { AnswersSchema } from "@/lib/answers";
import { evaluate } from "@/lib/engine/evaluate";
import { resultsFor } from "@/lib/explain/results";
import { LANGUAGES } from "@/lib/languages";
import { SCHEMES as ALL_SCHEMES } from "@/lib/rules";
import { schemesForState } from "@/lib/rules/forState";

const answers = AnswersSchema.parse({
  ageYears: 67,
  monthlyHouseholdIncomeInr: 1000,
  landOwnedAcres: 0,
  rationCard: "antyodaya",
  maritalStatus: "widowed",
  hasDisability: false,
  disabilityPercent: null,
  alreadyReceivesGovernmentPension: false,
  stateCode: "KA",
});

const SCHEMES = schemesForState(ALL_SCHEMES, answers.stateCode);

afterEach(() => vi.unstubAllGlobals());

describe("resultsFor", () => {
  it("returns one result for every scheme open to the person's state", async () => {
    const results = await resultsFor(answers, "en-IN");
    expect(results.map((r) => r.schemeId).sort()).toEqual(SCHEMES.map((s) => s.id).sort());
  });

  it("orders qualifying schemes first, and keeps the registry's order within a group", async () => {
    const results = await resultsFor(answers, "en-IN");
    const determinations = evaluate(answers, SCHEMES);
    const expected = (["qualifies", "near_miss", "not_eligible"] as const).flatMap((outcome) =>
      determinations.filter((d) => d.outcome === outcome).map((d) => d.schemeId),
    );
    expect(results.map((r) => r.schemeId)).toEqual(expected);
    expect(new Set(results.map((r) => r.outcome)).size).toBeGreaterThan(1);
  });

  it("carries the source, check date and state top-up from the rule file", async () => {
    for (const r of await resultsFor(answers, "en-IN")) {
      const scheme = SCHEMES.find((s) => s.id === r.schemeId)!;
      expect(r.sources).toEqual(scheme.sources);
      expect(r.sources[0].checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(r.stateTopUpPossible).toBe(scheme.stateTopUpPossible);
    }
  });

  it("uses the rule file's own words in English", async () => {
    for (const { schemeId, explanation } of await resultsFor(answers, "en-IN")) {
      const scheme = SCHEMES.find((s) => s.id === schemeId)!;
      expect(explanation.headline).toBe(scheme.name);
      expect(explanation.whatYouGet).toBe(scheme.benefit);
      expect(explanation.documents).toEqual(scheme.documents);
      expect(explanation.whereToGo).toBe(scheme.office);
      expect(explanation.whyRejected).toEqual(scheme.commonRejections);
      expect(explanation.nextStep.length).toBeGreaterThan(0);
    }
  });

  it("carries every failed criterion's own words, not just the first", async () => {
    // `Determination.blocking` is only failedCriteria[0]: a person failing two rules must be
    // told about both, not one arbitrary one.
    const results = await resultsFor(answers, "en-IN");
    const determinations = evaluate(answers, SCHEMES);
    for (const r of results) {
      const { failed } = determinations.find((d) => d.schemeId === r.schemeId)!;
      const { criteria } = SCHEMES.find((s) => s.id === r.schemeId)!;
      expect(r.failedCriteria, r.schemeId).toEqual(
        criteria.filter((c) => failed.includes(c.id)).map((c) => c.describe),
      );
    }
    // Otherwise this test would pass on nothing but empty lists.
    expect(results.some((r) => r.failedCriteria.length > 0)).toBe(true);
  });

  it.each([
    ["pmsym", { ageYears: 30, monthlyHouseholdIncomeInr: 20000 }, "near_miss", []],
    ["pmsym", { ageYears: 17, monthlyHouseholdIncomeInr: 20000 }, "near_miss", ["You are between 18 and 40 years old"]],
    ["pmsym", { ageYears: 50, monthlyHouseholdIncomeInr: 20000 }, "not_eligible", ["You are between 18 and 40 years old"]],
    [
      "pmkisan",
      { ageYears: 66, monthlyHouseholdIncomeInr: 25000, landOwnedAcres: 2, alreadyReceivesGovernmentPension: true },
      "near_miss",
      [],
    ],
    [
      "pmkisan",
      { ageYears: 50, monthlyHouseholdIncomeInr: 25000, landOwnedAcres: 0, alreadyReceivesGovernmentPension: true },
      "not_eligible",
      ["Your family owns cultivable land in your own name"],
    ],
  ])("says what to check when the app cannot tell, unless another rule already rules it out: %s %o", async (schemeId, changed, outcome, notMet) => {
    const scheme = SCHEMES.find((s) => s.id === schemeId)!;
    const toCheck = scheme.criteria.find((c) => c.cannotTell)!.cannotTell;
    const result = (await resultsFor({ ...answers, ...changed }, "en-IN")).find((r) => r.schemeId === schemeId)!;
    expect(result.outcome).toBe(outcome);
    expect(result.failedCriteria).toEqual(notMet);
    expect(result.explanation.nextStep).toBe(outcome === "near_miss" ? toCheck : notMet.join(" "));
  });

  it("makes no request in any language, and puts no answer in the results", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    for (const { code } of LANGUAGES) {
      for (const r of await resultsFor(answers, code)) {
        for (const field of Object.keys(answers)) expect(Object.keys(r)).not.toContain(field);
      }
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
