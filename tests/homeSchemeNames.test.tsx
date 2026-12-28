import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Home from "@/app/(home)/page";
import hindi from "@/content/schemes/hi-IN";
import { SCHEMES } from "@/lib/rules";

it("shows every scheme name in Hindi with the English below it, each marked with its language", () => {
  render(<Home />);
  for (const { name } of SCHEMES) {
    const english = screen.getByText(name);
    expect(english.lang).toBe("en-IN");
    const hindiLine = english.previousElementSibling as HTMLElement;
    expect(hindiLine.textContent).toBe(hindi[name]);
    expect(hindiLine.lang).toBe("hi-IN");
  }
});
