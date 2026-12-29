import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, vi, afterEach } from "vitest";

vi.mock("next/font/google", () => {
  const font = () => ({ variable: "font" });
  return {
    Plus_Jakarta_Sans: font,
    Geist: font,
    Noto_Sans_Devanagari: font,
    Noto_Sans_Bengali: font,
    Noto_Sans_Tamil: font,
    Noto_Sans_Telugu: font,
    Noto_Sans_Kannada: font,
    Noto_Sans_Gujarati: font,
    Noto_Sans_Malayalam: font,
    Noto_Sans_Gurmukhi: font,
    Noto_Sans_Oriya: font,
    Noto_Sans_Arabic: font,
  };
});

import HomeLayout, { metadata as homeMetadata } from "@/app/(home)/layout";
import LanguageLayout, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from "@/app/[lang]/layout";
import { generateMetadata as questionsMetadata } from "@/app/[lang]/questions/layout";
import { generateMetadata as resultsMetadata } from "@/app/[lang]/results/layout";
import { MESSAGES } from "@/content/i18n";
import { LANGUAGES } from "@/lib/languages";

const htmlLang = (html: string) => html.match(/^<html lang="([^"]+)"/)?.[1];

/** A wrong `lang` makes a screen reader read the page with the wrong voice. */
describe("each page is announced in the language it shows", () => {
  it("builds pages for all thirteen languages and nothing else", () => {
    expect(generateStaticParams()).toEqual(LANGUAGES.map(({ code }) => ({ lang: code })));
    expect(dynamicParams).toBe(false);
  });

  it.each(LANGUAGES.map(({ code }) => code))("%s", async (code) => {
    const params = Promise.resolve({ lang: code });
    const html = renderToStaticMarkup(await LanguageLayout({ params, children: "page" }));
    expect(htmlLang(html)).toBe(code);
    expect(html).toContain(MESSAGES[code]["footer.notGovernment"]);
    // The page starts with the skip link, in the page's language.
    const skipLink = new DOMParser().parseFromString(html, "text/html").querySelector("a");
    expect(skipLink?.textContent).toBe(MESSAGES[code]["nav.skip"]);
    if (code !== "en-IN") expect(skipLink?.textContent).not.toMatch(/[a-z]/i);
    expect(await generateMetadata({ params })).toMatchObject({
      title: "Haqdaar",
      description: MESSAGES[code]["app.tagline"],
    });
  });

  it("announces the picker as English, since it shows all thirteen scripts at once", () => {
    expect(htmlLang(renderToStaticMarkup(HomeLayout({ children: "page" })))).toBe("en-IN");
    expect(homeMetadata.description).toBe(MESSAGES["en-IN"]["app.tagline"]);
  });

  it("applies the stored theme before the page is drawn", () => {
    const html = renderToStaticMarkup(HomeLayout({ children: "page" }));
    const script = html.indexOf("localStorage.getItem('haqdaar-theme')");
    expect(script).toBeGreaterThan(0);
    expect(script).toBeLessThan(html.indexOf("<body"));
  });
});

describe("each page has its own title", () => {
  it.each(LANGUAGES.map(({ code }) => code))("%s", async (code) => {
    const params = Promise.resolve({ lang: code });
    const { title: questions } = await questionsMetadata({ params });
    const { title: results } = await resultsMetadata({ params });
    expect(questions).toMatch(/[^.।۔] \| Haqdaar$/);
    expect(MESSAGES[code]["app.tagline"]).toContain(String(questions).replace(" | Haqdaar", ""));
    expect(results).toBe(`${MESSAGES[code]["results.title"]} | Haqdaar`);
  });
});

describe("language alternatives for the published questionnaire", () => {
  const expected = Object.fromEntries([
    ...LANGUAGES.map(({ code }) => [
      code,
      `https://sattiku.github.io/haqdaar/${code}/questions/`,
    ]),
    ["x-default", "https://sattiku.github.io/haqdaar/"],
  ]);

  it.each(LANGUAGES.map(({ code }) => code))("includes all alternatives for %s", async (code) => {
    const params = Promise.resolve({ lang: code });
    expect((await questionsMetadata({ params })).alternates?.languages).toEqual(expected);
    expect((await resultsMetadata({ params })).alternates).toBeUndefined();
    expect((await generateMetadata({ params })).alternates).toBeUndefined();
  });

  it("does not put questionnaire alternatives on the picker", () => {
    expect(homeMetadata.alternates).toBeUndefined();
  });
});

describe("links when the site is not at the root of its domain", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("puts the base path in front, and nothing when there is none", async () => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/haqdaar");
    expect((await import("@/lib/config")).pageHref("/ur-IN/questions/")).toBe(
      "/haqdaar/ur-IN/questions/",
    );
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    expect((await import("@/lib/config")).pageHref("/")).toBe("/");
  });
});
