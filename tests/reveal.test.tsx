import { act, cleanup, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Reveal from "@/components/Reveal";

let scrollIntoView: () => void;

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        scrollIntoView = () => callback([{ isIntersecting: true }]);
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function renderAt(top: number): HTMLElement {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);
  render(<Reveal>step</Reveal>);
  return screen.getByText("step");
}

it("arrives visible, so the text can be read when the scripts do not", () => {
  expect(renderToStaticMarkup(<Reveal>step</Reveal>)).not.toContain("data-shown");
});

it("hides text below the screen until it is scrolled to", () => {
  const step = renderAt(window.innerHeight + 1);
  expect(step.dataset.shown).toBe("false");
  act(() => scrollIntoView());
  expect(step.dataset.shown).toBe("true");
});

it("never hides text that is already on screen", () => {
  expect(renderAt(10).dataset.shown).toBeUndefined();
});

it("leaves the text visible in a browser that cannot say when it is scrolled to", () => {
  vi.stubGlobal("IntersectionObserver", undefined);
  expect(renderAt(window.innerHeight + 1).dataset.shown).toBeUndefined();
});
