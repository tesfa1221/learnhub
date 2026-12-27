// jsdom suites get the DOM matchers and window shims; node-environment server
// suites import this file too, so every DOM dependency is guarded.
async function setupDom(): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  await import("@testing-library/jest-dom/vitest");
  Object.defineProperty(window, "scrollTo", {
    writable: true,
    value: () => {},
  });

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

void setupDom();
