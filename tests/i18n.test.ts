import { describe, it, expect } from "vitest";
import { LANGUAGES } from "@/lib/languages";
import { TWO_HECTARES_IN_ACRES } from "@/lib/rules/pmkmy";
import { MESSAGES, KEYS, t } from "@/content/i18n";

describe("i18n", () => {
  it("has a table for every supported language", () => {
    for (const lang of LANGUAGES) {
      expect(MESSAGES[lang.code], `missing table for ${lang.code}`).toBeDefined();
    }
  });

  it("translates every key in every language", () => {
    for (const lang of LANGUAGES) {
      for (const key of KEYS) {
        const value = MESSAGES[lang.code][key];
        expect(value, `${lang.code} is missing ${key}`).toBeDefined();
        expect(value.trim().length, `${lang.code}/${key} is empty`).toBeGreaterThan(0);
      }
    }
  });

  it("falls back to English for an unknown language", () => {
    expect(t("fr-FR", KEYS[0])).toBe(MESSAGES["en-IN"][KEYS[0]]);
  });

  it("never promises an outcome in the results heading", () => {
    // The non-negotiable copy rule, enforced in the language we can read.
    expect(MESSAGES["en-IN"]["results.qualifies.heading"].toLowerCase()).toContain("appear");
  });

  it("explains hectares with a number that keeps 2 hectares within the limit of the farmers' pension", () => {
    for (const { code } of LANGUAGES) {
      expect(MESSAGES[code]["q.land.example"], code).toContain("2.47");
    }
    expect(2 * 2.47).toBeLessThanOrEqual(TWO_HECTARES_IN_ACRES);
  });

  it("keeps the short name printed on the card on each ration card button", () => {
    for (const { code } of LANGUAGES) {
      expect(MESSAGES[code]["q.rationCard.antyodaya"], code).toContain("(AAY)");
      expect(MESSAGES[code]["q.rationCard.priority"], code).toContain("(PHH)");
    }
  });

  it("names both ends of the allowed range in every language", () => {
    for (const { code } of LANGUAGES) {
      expect(MESSAGES[code]["validation.range"], code).toMatch(/\{min\}.*\{max\}/);
      expect(MESSAGES[code]["validation.decimalRange"], code).toMatch(/\{min\}.*\{max\}/);
    }
  });
});
