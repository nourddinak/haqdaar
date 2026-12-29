import type { Determination, Scheme } from "@/lib/rules/types";
import {
  ASK_ABOUT_SCHEME,
  DOES_NOT_APPLY,
  localizeScheme,
  schemeText,
  type SchemeText,
} from "@/content/schemes";

export type Explanation = {
  headline: string;
  whatYouGet: string;
  documents: string[];
  whereToGo: string;
  whyRejected: string[];
  nextStep: string;
};

export type ExplainInput = {
  scheme: Scheme;
  determination: Determination;
  /** The scheme translations for the person's language, from `loadSchemeText`. */
  text: SchemeText;
};

function nextStepFor(input: ExplainInput): string {
  const { determination, text } = input;
  const scheme = localizeScheme(input.scheme, text);
  const doesNotApply = schemeText(text, DOES_NOT_APPLY);

  if (determination.outcome === "qualifies") {
    // `office` is a full sentence in every rule file ("Apply through your Gram
    // Panchayat…"), not the noun phrase an earlier template assumed — "Take your papers to
    // the Apply through your Gram Panchayat… and ask about…" is what that produced. Read
    // it as its own sentence and follow it with the instruction.
    const office = scheme.office.trim();
    const officeSentence = /[.!?।۔]$/.test(office) ? office : `${office}.`;
    const ask = schemeText(text, ASK_ABOUT_SCHEME).replace("{scheme}", () => scheme.name);
    return `${officeSentence} ${ask}`;
  }

  if (determination.outcome === "near_miss") {
    const toCheck = scheme.criteria.flatMap((c) =>
      c.cannotTell && determination.failed.includes(c.id) ? [c.cannotTell] : [],
    );
    if (toCheck.length > 0) return toCheck.join(" ");

    const blocking = determination.blocking?.describe;
    return blocking ? schemeText(text, blocking) : doesNotApply;
  }

  // not_eligible: the engine never sets `blocking` for this outcome, so fall back to the
  // failed criteria's own plain-language descriptions instead of a content-free message.
  // Rules that the app cannot judge are left out: another rule already rules the scheme out, and
  // "you may meet this rule" would seem to be about that one.
  const failedDescriptions = scheme.criteria
    .filter((c) => determination.failed.includes(c.id) && !c.cannotTell)
    .map((c) => c.describe);
  if (failedDescriptions.length > 0) {
    return failedDescriptions.join(" ");
  }
  return doesNotApply;
}

/**
 * Puts a decision into words, using only the rule file's own text or its stored translation.
 * It cannot change the decision.
 */
export function explanationFor(input: ExplainInput): Explanation {
  const scheme = localizeScheme(input.scheme, input.text);
  return {
    headline: scheme.name,
    whatYouGet: scheme.benefit,
    documents: [...scheme.documents],
    whereToGo: scheme.office,
    whyRejected: [...scheme.commonRejections],
    nextStep: nextStepFor(input),
  };
}
