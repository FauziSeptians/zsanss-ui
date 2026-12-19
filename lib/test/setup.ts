import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Menjalankan cleanup setelah setiap pengujian agar tidak ada side-effect di DOM
afterEach(() => {
  cleanup();
});

// Mock ResizeObserver for components using it (Radix UI, vaul)
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = ResizeObserverMock;

// Mock PointerEvent for Radix UI / vaul
if (typeof window !== "undefined" && !window.PointerEvent) {
  // @ts-ignore
  window.PointerEvent = class PointerEvent extends MouseEvent {};
}

// Mock IntersectionObserver
class IntersectionObserverMock {
  root = null;
  rootMargin = "";
  thresholds = [];
  disconnect() {}
  observe() {}
  takeRecords() { return []; }
  unobserve() {}
}

window.IntersectionObserver = IntersectionObserverMock as any;


