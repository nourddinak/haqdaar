import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import SkipLink from "@/components/SkipLink";
import MainContent from "@/components/MainContent";

afterEach(cleanup);

it("moves focus to the content without adding a hash entry and keeps a no-script link", () => {
  render(
    <>
      <SkipLink label="Skip to content" />
      <MainContent>Questions</MainContent>
    </>
  );
  const link = screen.getByRole("link", { name: "Skip to content" });
  expect(link.getAttribute("href")).toBe("#main");
  link.focus();
  expect(fireEvent.click(link)).toBe(false);
  expect(document.activeElement).toBe(screen.getByRole("main"));
});

it("brings links fully into view for keyboard focus without scrolling on pointer focus", () => {
  render(
    <MainContent>
      <a href="/en-IN/questions/">English</a>
      <a href="/ur-IN/questions/">Urdu</a>
    </MainContent>
  );
  const english = screen.getByRole("link", { name: "English" });
  const urdu = screen.getByRole("link", { name: "Urdu" });
  english.scrollIntoView = vi.fn();
  urdu.scrollIntoView = vi.fn();

  fireEvent.mouseDown(urdu);
  urdu.focus();
  expect(urdu.scrollIntoView).not.toHaveBeenCalled();

  urdu.blur();
  fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
  english.focus();
  expect(english.scrollIntoView).toHaveBeenCalledWith({ block: "nearest", behavior: "instant" });
});
