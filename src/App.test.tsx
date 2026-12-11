import { render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import App from "./App";
import { education, experience } from "./content/experience";
import { cv, socialLinks } from "./content/links";

beforeAll(() => {
  // jsdom has no IntersectionObserver; nothing is ever "in view" in these tests.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

describe("App", () => {
  it("renders the name as the only top-level heading", () => {
    render(<App />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Miles Bailey-Braendgaard");
  });

  it("offers the CV as a named download from all three buttons", () => {
    render(<App />);
    const links = screen.getAllByRole("link", { name: /resume/i });
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAttribute("href", cv.url);
      expect(link).toHaveAttribute("download", cv.downloadName);
    }
  });

  it("lists every experience and education entry", () => {
    render(<App />);
    for (const entry of [...experience, ...education]) {
      expect(screen.getAllByRole("link", { name: entry.organisation }).length).toBeGreaterThan(0);
    }
  });

  it("gives hero navigation targets that exist on the page", () => {
    const { container } = render(<App />);
    for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(container.querySelector(link.getAttribute("href") ?? "")).not.toBeNull();
    }
  });

  it("labels social links and opens them safely in a new tab", () => {
    render(<App />);
    const footer = within(screen.getByRole("contentinfo"));
    const linkedin = footer.getByRole("link", { name: /linkedin/i });
    expect(linkedin).toHaveAttribute("href", socialLinks.linkedin);
    expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
    expect(footer.getByRole("link", { name: /email/i })).toHaveAttribute("href", socialLinks.email);
  });

  it("gives every image alternative text", () => {
    const { container } = render(<App />);
    for (const image of container.querySelectorAll("img")) {
      expect(image).toHaveAttribute("alt");
    }
  });
});
