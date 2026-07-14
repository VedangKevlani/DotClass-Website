import "@testing-library/jest-dom/vitest";
import React from "react";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

const motionOnlyProps = new Set([
  "animate",
  "exit",
  "initial",
  "layout",
  "layoutId",
  "transition",
  "viewport",
  "whileHover",
  "whileInView",
  "whileTap",
]);

vi.mock("framer-motion", async (importOriginal) => {
  const actual = await importOriginal<typeof import("framer-motion")>();
  const components = new Map<string, React.ComponentType<Record<string, unknown>>>();
  const motion = new Proxy(actual.motion, {
    get: (target, property, receiver) => {
      if (typeof property !== "string" || property === "create") {
        return Reflect.get(target, property, receiver);
      }

      const tag = property;
      if (!components.has(tag)) {
        components.set(tag, React.forwardRef<HTMLElement, Record<string, unknown>>(
          ({ children, ...props }, ref) => {
            const domProps = Object.fromEntries(
              Object.entries(props).filter(([key]) => !motionOnlyProps.has(key)),
            );
            return React.createElement(tag, { ...domProps, ref }, children);
          },
        ));
      }
      return components.get(tag);
    },
  });

  return {
    ...actual,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => (
      React.createElement(React.Fragment, null, children)
    ),
    motion,
  };
});

Object.defineProperty(window, "matchMedia", {
  configurable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

class IntersectionObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

vi.stubGlobal("ResizeObserver", ResizeObserverMock);
vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
vi.stubGlobal("fetch", vi.fn(() => {
  throw new Error("Unexpected network request from a unit test");
}));

Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  configurable: true,
  value: vi.fn(() => ({
    fillStyle: "",
    font: "",
    getImageData: () => ({ data: new Uint8ClampedArray([0, 0, 0, 255]) }),
    measureText: (text: string) => ({ width: text.length * 8 }),
  })),
});

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
  document.body.style.cssText = "";
  vi.clearAllMocks();
});
