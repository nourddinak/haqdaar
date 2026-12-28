import { describe, expect, it } from "vitest";
import { parseNumberText, plainNumberText } from "@/lib/numberText";

describe("numbers typed by a person", () => {
  it.each([
    "०१२३४५६७८९", "০১২৩৪৫৬৭৮৯", "੦੧੨੩੪੫੬੭੮੯", "૦૧૨૩૪૫૬૭૮૯", "୦୧୨୩୪୫୬୭୮୯", "௦௧௨௩௪௫௬௭௮௯",
    "౦౧౨౩౪౫౬౭౮౯", "೦೧೨೩೪೫೬೭೮೯", "൦൧൨൩൪൫൬൭൮൯", "۰۱۲۳۴۵۶۷۸۹", "٠١٢٣٤٥٦٧٨٩", "0123456789",
  ])("reads the digits %s", (digits) => {
    expect(plainNumberText(digits)).toBe("0123456789");
  });

  it.each([
    ["10,000", 10000], ["১,০০,০০০", 100000], ["۱۰٬۰۰۰", 10000],
    ["2.5", 2.5], ["২.৫", 2.5], ["۲٫۵", 2.5], ["67.", 67], [".5", 0.5], [" 67 ", 67],
  ])("reads %s as %d", (typed, value) => {
    expect(parseNumberText(plainNumberText(typed))).toBe(value);
  });

  it.each(["", " ", "-", "60-", "-5", "abc", "67 years", "0x10", "1e3", "1.2.3", "Infinity"])(
    "does not take %j for a number",
    (typed) => {
      expect(parseNumberText(plainNumberText(typed))).toBeNaN();
    },
  );
});
