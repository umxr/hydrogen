import { afterEach, describe, expect, it, vi } from "vitest";

import { anyAbortSignal } from "./any-abort-signal";

function removeAbortSignalAny() {
  Object.defineProperty(AbortSignal, "any", { configurable: true, value: undefined });
}

describe("anyAbortSignal", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses AbortSignal.any when the runtime has it", () => {
    const any = vi.spyOn(AbortSignal, "any");
    const signals = [new AbortController().signal];

    anyAbortSignal(signals);

    expect(any).toHaveBeenCalledExactlyOnceWith(signals);
  });

  describe("without AbortSignal.any", () => {
    const nativeAny = AbortSignal.any;

    afterEach(() => {
      Object.defineProperty(AbortSignal, "any", {
        configurable: true,
        value: nativeAny,
        writable: true,
      });
    });

    it("aborts with the reason of the first signal that aborts", () => {
      removeAbortSignalAny();
      const first = new AbortController();
      const second = new AbortController();
      const signal = anyAbortSignal([first.signal, second.signal]);
      const reason = new Error("second");

      expect(signal.aborted).toBe(false);
      second.abort(reason);
      first.abort(new Error("first"));

      expect(signal.aborted).toBe(true);
      expect(signal.reason).toBe(reason);
    });

    it("returns an aborted signal when a signal has already aborted", () => {
      removeAbortSignalAny();
      const reason = new Error("already aborted");
      const signal = anyAbortSignal([new AbortController().signal, AbortSignal.abort(reason)]);

      expect(signal.aborted).toBe(true);
      expect(signal.reason).toBe(reason);
    });

    it("aborts with a TimeoutError when a timeout signal fires", async () => {
      removeAbortSignalAny();
      const signal = anyAbortSignal([new AbortController().signal, AbortSignal.timeout(1)]);

      await new Promise((resolve) => signal.addEventListener("abort", resolve, { once: true }));

      expect((signal.reason as DOMException).name).toBe("TimeoutError");
    });

    it("stops listening to the other signals after it aborts", () => {
      removeAbortSignalAny();
      const first = new AbortController();
      const second = new AbortController();
      const addListener = vi.spyOn(second.signal, "addEventListener");
      anyAbortSignal([first.signal, second.signal]);

      const options = addListener.mock.calls[0]?.[2] as AddEventListenerOptions;
      first.abort();

      expect(options.once).toBe(true);
      expect(options.signal?.aborted).toBe(true);
    });
  });
});
