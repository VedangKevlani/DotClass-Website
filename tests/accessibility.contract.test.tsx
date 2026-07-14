import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import ContactPage from "../src/pages/ContactPage";
import Footer from "../src/components/Footer";
import { APPROVED_CONTACT_ACTIONS } from "./helpers/approved-spec";

describe("public-page accessibility contract", () => {
  it("renders every contact control with an accessible name or label", () => {
    const { container } = render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    const controls = container.querySelectorAll("a[href], button, input, select, textarea");
    expect(controls.length).toBeGreaterThan(0);
    for (const control of controls) {
      expect(control).toHaveAccessibleName();
    }
    for (const action of APPROVED_CONTACT_ACTIONS) {
      expect(screen.getByRole("link", { name: new RegExp(action, "i") })).toBeVisible();
    }
  });

  it("has no automated accessibility violations on visible contact content", async () => {
    const { container } = render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );
    const results = await axe(container);
    expect(results.violations.map(({ id }) => id)).toEqual([]);
  });

  it("has no automated accessibility violations in the global footer", async () => {
    const { container } = render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    const results = await axe(container);
    expect(results.violations.map(({ id }) => id)).toEqual([]);
  });
});
