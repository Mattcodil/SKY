/**
 * Debug logger.
 *
 * Check-in payloads contain what users wrote about their feelings, so they
 * must never reach production logs. debugLog is silent unless
 * NODE_ENV is not "production" AND DEBUG_LOGS=true.
 */
const enabled = (): boolean =>
  process.env.NODE_ENV !== "production" &&
  process.env.DEBUG_LOGS === "true";

export const debugLog = (...args: unknown[]): void => {
  if (enabled()) {
    console.log(...args);
  }
};
