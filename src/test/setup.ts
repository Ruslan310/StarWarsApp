import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

// Extend Vitest's expect with jest-dom matchers
expect.extend(matchers);

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock fetch globally to prevent real network requests
globalThis.fetch = vi.fn() as unknown as typeof fetch;

// Polyfill IntersectionObserver for jsdom environment
class MockIntersectionObserver implements IntersectionObserver {
  constructor(_: IntersectionObserverCallback) {}

  readonly root: Element | Document | null = null;

  readonly rootMargin = '';

  readonly thresholds = [] as number[];

  observe(): void {
    // no-op
  }

  unobserve(): void {
    // no-op
  }

  disconnect(): void {
    // no-op
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

(globalThis as unknown as { IntersectionObserver: typeof IntersectionObserver }).IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;

// Polyfill ResizeObserver used by React Flow
class MockResizeObserver implements ResizeObserver {
  observe(): void {
    // no-op
  }

  unobserve(): void {
    // no-op
  }

  disconnect(): void {
    // no-op
  }

  takeRecords(): ResizeObserverEntry[] {
    return [];
  }
}

(globalThis as unknown as { ResizeObserver: typeof ResizeObserver }).ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;

