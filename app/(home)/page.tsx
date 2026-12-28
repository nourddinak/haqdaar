import Notice from "@/components/Notice";
import LanguageGrid from "@/components/LanguageGrid";
import HeroArt from "@/components/HeroArt";
import Reveal from "@/components/Reveal";
import { SCHEMES } from "@/lib/rules";
import { INDIAN_STATES } from "@/lib/states";
import { schemeText } from "@/content/schemes";
import HINDI_SCHEME_TEXT from "@/content/schemes/hi-IN";
import { ArrowDown, Link2, ShieldCheck, Lock, Landmark } from "lucide-react";
import {
  HERO,
  STEPS,
  TRUST,
  SCHEMES_HEADING,
  SECTION,
  VERIFIED_LABEL,
  FOOTER_NOTE,
  type Bilingual,
} from "@/content/landing";

/**
 * The home page. It runs before a language has been chosen, so every line appears twice —
 * Hindi first (the largest single share of the intended audience), then English.
 *
 * Its whole job is to get someone to the language picker, so it is kept short: a hero, the
 * picker, three steps, the schemes at a glance, and the trust claims. Each point is made
 * once. An earlier version made "free, nothing stored" four times (badges, a stats row, a
 * trust card, a closing band) and ran to sixteen phone screens; the detail it cut — the
 * full benefit text and an example result card — is what the results page itself shows.
 *
 * The page sits on the `--wide` frame; prose inside it is capped at `--measure` (see
 * `globals.css`).
 */

/**
 * Every bilingual element renders as a stack, never a concatenation: Hindi at full size,
 * English directly beneath, smaller and muted. `lang` is set per node so a screen reader
 * switches voice at the right point and the per-script font stack resolves.
 */
function Pair({
  text,
  className = "",
  size = "body",
}: {
  text: Bilingual;
  className?: string;
  /** `display` keeps the English line under a large heading from competing with it. */
  size?: "body" | "display";
}) {
  return (
    <span className={className}>
      <span lang="hi-IN" className="block">
        {text.hi}
      </span>
      <span
        lang="en-IN"
        className={`block font-normal leading-snug text-text-muted ${
          size === "display" ? "mt-2 text-[0.56em]" : "mt-1 text-[0.82em]"
        }`}
      >
        {text.en}
      </span>
    </span>
  );
}

const TRUST_ICON = {
  sourced: Link2,
  rules: ShieldCheck,
  private: Lock,
  notGov: Landmark,
} as const;

/** One section heading treatment for the whole page. */
function SectionHeading({ text }: { text: Bilingual }) {
  return (
    <h2 className="font-display max-w-[var(--measure)] text-2xl font-extrabold leading-tight text-text sm:text-3xl">
      <Pair text={text} size="display" />
    </h2>
  );
}

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero. The illustration is desktop-only: on a phone it costs a screen of scrolling. */}
      <section className="aurora border-b border-border">
        <div className="frame grid items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-accent">
              <span lang="hi-IN">{HERO.eyebrow.hi}</span>
              <span lang="en-IN" className="ms-2 font-normal text-text-muted">
                {HERO.eyebrow.en}
              </span>
            </p>

            <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.08] text-text sm:text-5xl">
              <Pair text={HERO.title} size="display" />
            </h1>

            <p className="mt-6 max-w-[32rem] text-lg leading-relaxed">
              <Pair text={HERO.body} />
            </p>

            <a href="#pick" className="btn-primary sheen pop mt-8">
              <span className="flex flex-col items-start leading-tight">
                <span lang="hi-IN">{HERO.start.hi}</span>
                <span lang="en-IN" className="text-[0.8em] font-semibold opacity-85">
                  {HERO.start.en}
                </span>
              </span>
              <ArrowDown aria-hidden="true" className="size-[1.25rem] shrink-0" strokeWidth={2.5} />
            </a>
          </div>

          <div aria-hidden="true" className="hidden lg:block">
            <HeroArt className="mx-auto max-w-[28rem]" />
          </div>
        </div>
      </section>

      {/* The picker — the product's front door. */}
      <section id="pick" className="scroll-mt-20 border-b border-border bg-bg">
        <div className="frame px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading text={HERO.cta} />

          <LanguageGrid
            verifiedLabel={`${VERIFIED_LABEL.hi} — ${VERIFIED_LABEL.en}`}
            className="mt-8"
          />

          {/* The caveat sits beside the choice it applies to. */}
          <div className="mt-6 max-w-[var(--measure)]">
            <Notice>
              <span lang="hi-IN" className="block">{FOOTER_NOTE.hi}</span>
              <span lang="en-IN" className="mt-1 block text-[0.9em] opacity-80">
                {FOOTER_NOTE.en}
              </span>
            </Notice>
          </div>
        </div>
      </section>

      {/* How it works — a real sequence, so it is numbered. */}
      <section id="how" className="scroll-mt-20 border-b border-border bg-bg-elevated">
        <div className="frame px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading text={SECTION.stepsHeading} />

          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {STEPS.map((step, index) => (
              <li key={step.title.en} className="flex gap-4 md:flex-col md:gap-4">
                <span
                  aria-hidden="true"
                  className="bubble bg-accent-fill font-display text-xl font-extrabold tabular-nums text-accent-text"
                >
                  {index + 1}
                </span>
                <Reveal delay={index * 90} className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold leading-tight text-text">
                    <Pair text={step.title} />
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-text-muted">
                    <Pair text={step.body} />
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/*
        The schemes at a glance: what each pays, and its name. The amount leads because
        "₹5 lakh a year" is the whole argument for spending two minutes here. The full
        benefit text is on the results page, where it applies to the reader.
      */}
      <section className="border-b border-border bg-bg">
        <div className="frame px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading text={SCHEMES_HEADING} />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SCHEMES.map((scheme) => {
              const hindiName = schemeText(HINDI_SCHEME_TEXT, scheme.name);
              return (
                <li key={scheme.id} className="card min-w-0 p-5">
                  <p className="font-display text-2xl font-extrabold leading-none tabular-nums text-accent">
                    {scheme.benefitHeadline}
                  </p>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-text">
                    {/* A name with no Hindi yet comes back in English: show it once. */}
                    {hindiName === scheme.name ? (
                      scheme.name
                    ) : (
                      <Pair text={{ hi: hindiName, en: scheme.name }} />
                    )}
                  </h3>
                  {scheme.stateCode && (
                    <p className="mt-1 text-sm text-text-muted">
                      {INDIAN_STATES.find((s) => s.code === scheme.stateCode)?.name}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Why trust it — four short claims, no boxes. */}
      <section className="bg-bg-elevated">
        <div className="frame px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading text={SECTION.trustHeading} />

          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {TRUST.map((item) => {
              const Icon = TRUST_ICON[item.key];
              return (
                <li key={item.title.en} className="min-w-0">
                  <Icon aria-hidden="true" className="size-[1.5rem] text-accent" strokeWidth={2} />
                  <h3 className="font-display mt-3 text-base font-bold leading-tight text-text">
                    <Pair text={item.title} />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    <Pair text={item.body} />
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
