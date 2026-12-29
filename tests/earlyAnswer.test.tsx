import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";

const { langRef } = vi.hoisted(() => ({ langRef: { current: "en-IN" } }));
vi.mock("next/navigation", () => ({
  useParams: () => ({ lang: langRef.current }),
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn() }),
}));

import Questionnaire from "@/app/[lang]/questions/page";
import { t } from "@/content/i18n";

afterEach(() => {
  cleanup();
  history.replaceState(null, "");
  document.body.innerHTML = "";
});

/** What a slow phone does: shows the server's HTML, takes typing, and only then runs React. */
function loadSlowly(langCode: string, typedEarly: string) {
  langRef.current = langCode;
  const container = document.createElement("div");
  container.innerHTML = renderToString(<Questionnaire />);
  document.body.appendChild(container);
  container.querySelector("input")!.value = typedEarly;
  render(<Questionnaire />, { container, hydrate: true });
  return {
    input: () => container.querySelector("input")!,
    next: () => screen.getByText(t(langCode, "nav.next")).closest("button")!,
  };
}

describe("the message for a page whose scripts did not arrive", () => {
  it("waits hidden in the page's HTML and goes away when React starts", () => {
    langRef.current = "ur-IN";
    const container = document.createElement("div");
    container.innerHTML = renderToString(<Questionnaire />);
    document.body.appendChild(container);
    const message = container.querySelector<HTMLElement>("#not-loaded")!;
    expect(message.hidden).toBe(true);
    expect(message.textContent).toContain(t("ur-IN", "error.generic"));
    // The publishing workflow runs the tests with the site's folder set.
    expect(message.querySelector("a")!.getAttribute("href")).toBe(
      `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/ur-IN/questions/`,
    );

    // A slow phone: the script in SiteLayout has shown it already.
    message.hidden = false;
    render(<Questionnaire />, { container, hydrate: true });
    expect(container.querySelector("#not-loaded")).toBeNull();
  });
});

describe("an answer typed before the page has finished loading", () => {
  it.each(["en-IN", "hi-IN", "ur-IN"])("is kept and can be submitted (%s)", async (langCode) => {
    const { input, next } = loadSlowly(langCode, "65");
    expect(input().value).toBe("65");
    expect(next().disabled).toBe(false);

    fireEvent.click(next());
    expect(screen.getByText(t(langCode, "q.income.label"))).toBeDefined();
    fireEvent.click(screen.getByText(t(langCode, "nav.back")));
    await screen.findByText(t(langCode, "q.age.label"));
    expect(input().value).toBe("65");
  });

  it("keeps the age typed while a reload on question five returns to question one", async () => {
    for (let step = 1; step <= 5; step++) history.pushState({ haqdaarStep: step }, "");

    const { input, next } = loadSlowly("en-IN", "71");
    await waitFor(() => expect(history.state).toEqual({ haqdaarStep: 1 }));
    expect(input().value).toBe("71");
    expect(next().disabled).toBe(false);
    fireEvent.click(next());
    expect(screen.getByText(t("en-IN", "q.income.label"))).toBeDefined();
  });

  it("is read in local digits, too", () => {
    const { input, next } = loadSlowly("bn-IN", "৬৭");
    expect(input().value).toBe("67");
    expect(next().disabled).toBe(false);
  });

  it("is still checked: an impossible age cannot be submitted", () => {
    const { input, next } = loadSlowly("en-IN", "650");
    expect(input().value).toBe("650");
    expect(next().disabled).toBe(true);
  });

  it("leaves an untouched box empty", () => {
    const { input, next } = loadSlowly("en-IN", "");
    expect(input().value).toBe("");
    expect(next().disabled).toBe(true);
  });
});
