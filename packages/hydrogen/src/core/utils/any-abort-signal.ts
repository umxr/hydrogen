/**
 * Returns a signal that aborts when the first of `signals` aborts, with that signal's reason.
 * Uses `AbortSignal.any` where the runtime has it. Browsers before Safari 17.4, Chrome 116, and
 * Firefox 124 don't, and a direct call there throws before the request starts.
 */
export function anyAbortSignal(signals: AbortSignal[]): AbortSignal {
  if (typeof AbortSignal.any === "function") return AbortSignal.any(signals);

  const controller = new AbortController();
  for (const signal of signals) {
    if (signal.aborted) {
      controller.abort(signal.reason);
      break;
    }
    // The listener option removes every listener once the combined signal aborts.
    signal.addEventListener("abort", () => controller.abort(signal.reason), {
      once: true,
      signal: controller.signal,
    });
  }
  return controller.signal;
}
