import type { Scheme } from "@/lib/rules/types";

/** Translated lines, keyed by the exact English text in `lib/rules/`. */
export type SchemeText = Record<string, string>;

/**
 * Translations of the scheme details.
 *
 * Keying by the English line is a safety measure. The rule files are the source of truth, so
 * when one changes, its old translation stops matching and the person sees the new English
 * instead of an out-of-date translation.
 *
 * Each file is loaded only when its language is used. A normal import would send every
 * translation, about 300 KB, to every phone.
 */
export const SCHEME_TRANSLATIONS: Record<
  string,
  {
    /** Must match the `Native-speaker reviewed:` line at the top of the file. */
    reviewed: boolean;
    load: () => Promise<{ default: SchemeText }>;
  }
> = {
  "bn-IN": { reviewed: false, load: () => import("./bn-IN") },
  "hi-IN": { reviewed: false, load: () => import("./hi-IN") },
  "mr-IN": { reviewed: false, load: () => import("./mr-IN") },
  "ta-IN": { reviewed: false, load: () => import("./ta-IN") },
  "te-IN": { reviewed: false, load: () => import("./te-IN") },
  "ur-IN": { reviewed: false, load: () => import("./ur-IN") },
};

export const ASK_ABOUT_SCHEME = "Take your papers there and ask about {scheme}.";
export const DOES_NOT_APPLY = "This does not apply to you right now.";
export const TRANSLATION_NOTE =
  "These scheme details were translated by a computer. Nobody who speaks this language has checked them yet. If something is unclear, ask at the office.";

/** The translations for one language. Empty when it has none, which shows the English. */
export async function loadSchemeText(langCode: string): Promise<SchemeText> {
  return (await SCHEME_TRANSLATIONS[langCode]?.load())?.default ?? {};
}

/** The translation of one English line, or the English itself when there is none. */
export function schemeText(text: SchemeText, english: string): string {
  if (!Object.hasOwn(text, english)) return english;
  return text[english].trim() || english;
}

/** The same scheme with its words translated. Ids, rules and sources are untouched. */
export function localizeScheme(scheme: Scheme, text: SchemeText): Scheme {
  const tr = (english: string) => schemeText(text, english);
  return {
    ...scheme,
    name: tr(scheme.name),
    benefit: tr(scheme.benefit),
    documents: scheme.documents.map(tr),
    office: tr(scheme.office),
    commonRejections: scheme.commonRejections.map(tr),
    criteria: scheme.criteria.map((c) => ({
      ...c,
      describe: tr(c.describe),
      cannotTell: c.cannotTell && tr(c.cannotTell),
    })),
  };
}

/** The "translated by a computer" note for a card, or undefined when none is needed. */
export function translationNote(langCode: string, text: SchemeText): string | undefined {
  const entry = SCHEME_TRANSLATIONS[langCode];
  return entry && !entry.reviewed ? schemeText(text, TRANSLATION_NOTE) : undefined;
}
