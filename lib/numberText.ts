/** The digit zero of each script. Its other nine digits follow it in order. */
const ZEROS = [..."०০੦૦୦௦౦೦൦۰٠"];

/**
 * Turns what a person typed into the form the app reads: local digits become 0 to 9, and the commas
 * inside "10,000" go. Anything else stays, so that the person sees what is wrong.
 */
export function plainNumberText(typed: string): string {
  return typed
    .replace(/\p{Nd}/gu, (digit) => {
      const zero = ZEROS.find((z) => digit >= z && digit.charCodeAt(0) - z.charCodeAt(0) < 10);
      return zero ? String(digit.charCodeAt(0) - zero.charCodeAt(0)) : digit;
    })
    .replace(/[,٬]/g, "")
    .replace("٫", ".");
}

/** The number in that text, or NaN. Stricter than `Number`, which also reads "" and "0x10". */
export function parseNumberText(text: string): number {
  return /^(\d+\.?\d*|\.\d+)$/.test(text.trim()) ? Number(text) : NaN;
}
