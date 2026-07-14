import React from "react";
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { APPROVED_FIREBASE_SPEC } from "./helpers/approved-spec";
import { renderAppAt } from "./helpers/render-app";
import { exists, readText } from "./helpers/repository";

const publicRoutes = ["/", "/about", "/services", "/careers", "/contact"] as const;

describe("rendered production metadata", () => {
  it.each(publicRoutes)("renders canonical metadata for %s", (route) => {
    renderAppAt(route);
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const expected = route === "/"
      ? `${APPROVED_FIREBASE_SPEC.canonicalOrigin}/`
      : `${APPROVED_FIREBASE_SPEC.canonicalOrigin}${route}`;

    expect(canonical).not.toBeNull();
    expect(canonical?.href).toBe(expected);
  });

  it("renders a substantive description on the home route", () => {
    renderAppAt("/");
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    expect(description?.content.length ?? 0).toBeGreaterThanOrEqual(40);
  });
});

describe("robots and sitemap discovery", () => {
  const robots = readText("public/robots.txt");
  const sitemap = readText("public/sitemap.xml");

  it("publishes canonical robots and sitemap files", () => {
    expect(exists("public/robots.txt")).toBe(true);
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain(
      `Sitemap: ${APPROVED_FIREBASE_SPEC.canonicalOrigin}/sitemap.xml`,
    );
    expect(exists("public/sitemap.xml")).toBe(true);
  });

  it("lists every public route with canonical HTTPS URLs", () => {
    for (const route of publicRoutes) {
      const expected = route === "/"
        ? `${APPROVED_FIREBASE_SPEC.canonicalOrigin}/`
        : `${APPROVED_FIREBASE_SPEC.canonicalOrigin}${route}`;
      expect(sitemap, `Sitemap must include ${route}`).toContain(`<loc>${expected}</loc>`);
    }
    expect(sitemap).not.toMatch(/<loc>http:|localhost|firebaseapp\.com|web\.app/i);
  });
});

describe("rendered soft-404 behavior", () => {
  it("renders a visible noindex page without an unmatched-route warning", () => {
    const originalWarn = console.warn;
    let emittedUnmatchedRouteWarning = false;
    const warningSpy = vi.spyOn(console, "warn").mockImplementation((...args) => {
      if (String(args[0]).includes("No routes matched location")) {
        emittedUnmatchedRouteWarning = true;
        return;
      }
      originalWarn(...args);
    });

    try {
      renderAppAt("/this-route-does-not-exist");
    } finally {
      warningSpy.mockRestore();
    }

    const heading = screen.queryByRole("heading", { name: /not found|404/i });
    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const directives = robots?.content.toLowerCase().split(",").map((item) => item.trim()) ?? [];
    expect({
      hasVisibleHeading: Boolean(heading),
      hasNoindex: directives.includes("noindex"),
      emittedUnmatchedRouteWarning,
    }).toEqual({
      hasVisibleHeading: true,
      hasNoindex: true,
      emittedUnmatchedRouteWarning: false,
    });
  });
});
