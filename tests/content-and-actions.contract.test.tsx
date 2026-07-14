import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Careers from "../src/pages/Careers";
import ContactPage from "../src/pages/ContactPage";
import Footer from "../src/components/Footer";
import {
  APPROVED_CONTACT_ACTIONS,
  APPROVED_NEUTRALIZED_CLAIMS,
  APPROVED_PRESERVED_CONTENT,
} from "./helpers/approved-spec";
import { renderAppAt } from "./helpers/render-app";
import { readJson, readText } from "./helpers/repository";

function renderInRouter(component: React.ReactNode) {
  return render(<MemoryRouter>{component}</MemoryRouter>);
}

describe("approved public contact behavior", () => {
  it("renders accessible email and WhatsApp links matching Footer destinations", () => {
    const footerRender = renderInRouter(<Footer />);
    const footerEmail = footerRender.container.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    const footerWhatsApp = footerRender.container.querySelector<HTMLAnchorElement>('a[href*="wa.me/"]');
    const footerDestinations = [footerEmail?.href, footerWhatsApp?.href];
    footerRender.unmount();

    const contactRender = renderInRouter(<ContactPage />);
    const contactEmail = contactRender.container.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    const contactWhatsApp = contactRender.container.querySelector<HTMLAnchorElement>('a[href*="wa.me/"]');
    const contactDestinations = [contactEmail?.href, contactWhatsApp?.href];

    expect(footerDestinations.every(Boolean)).toBe(true);
    expect(contactDestinations.every(Boolean)).toBe(true);
    expect(contactDestinations[0] === footerDestinations[0]).toBe(true);
    expect(contactDestinations[1] === footerDestinations[1]).toBe(true);
    for (const action of APPROVED_CONTACT_ACTIONS) {
      expect(screen.getByRole("link", { name: new RegExp(action, "i") })).toBeVisible();
    }
  });

  it("activates contact links without network calls or fake delivery state", async () => {
    const user = userEvent.setup();
    const { container } = renderInRouter(<ContactPage />);
    container.addEventListener("click", (event) => event.preventDefault());

    for (const action of APPROVED_CONTACT_ACTIONS) {
      await user.click(screen.getByRole("link", { name: new RegExp(action, "i") }));
    }

    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
    expect(screen.queryByText(/message sent|successfully delivered|received your request/i))
      .not.toBeInTheDocument();
    expect(container.querySelector("form")).toBeNull();
  });
});

describe("approved careers behavior", () => {
  it("shows no active job listings", () => {
    renderInRouter(<Careers />);
    expect(screen.getByRole("heading", { name: /current openings/i })).toBeVisible();
    expect(screen.getByText(/no openings at this time/i)).toBeVisible();
    expect(screen.queryByRole("link", { name: /apply/i })).not.toBeInTheDocument();
  });

  it("offers honest email contact without simulated forms", async () => {
    const user = userEvent.setup();
    const { container } = renderInRouter(<Careers />);
    container.addEventListener("click", (event) => event.preventDefault());

    const emailLink = screen.getByRole("link", { name: /email us/i });
    expect(emailLink).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
    await user.click(emailLink);

    expect(container.querySelector("form")).toBeNull();
    expect(screen.queryByText(/application submitted|details sent/i)).not.toBeInTheDocument();
    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
  });
});

describe("approved production content decisions", () => {
  it.each(["/", "/about", "/services", "/contact"])(
    "neutralizes unverified visible claims on %s",
    (route) => {
      renderAppAt(route);
      const visibleContent = document.body.textContent ?? "";
      for (const claim of APPROVED_NEUTRALIZED_CLAIMS) {
        expect(claim.test(visibleContent)).toBe(false);
      }
      cleanup();
    },
  );

  it("keeps the root application free of backend runtime dependencies", () => {
    const dependencies = (readJson("package.json").dependencies ?? {}) as Record<string, string>;
    expect(Object.keys(dependencies)).not.toEqual(expect.arrayContaining([
      "bullmq",
      "ioredis",
      "whatsapp-web.js",
    ]));
  });

  it("enumerates every approved preserved item as a pre-deployment blocker", () => {
    const audit = readText("docs/PRODUCTION-CONTENT-AUDIT.md");
    expect(audit).toMatch(/pre-deployment blocker/i);
    for (const item of APPROVED_PRESERVED_CONTENT.simulatedSurfaces) {
      expect(audit, `Audit must enumerate ${item}`).toContain(item);
    }
  });
});
