/**
 * Persistent anonymous session.
 *
 * The backend keeps a sliding 180-day session. We remember its id on the
 * device so a returning user keeps their mood history (before, a brand-new
 * session was created on every check-in).
 */
const STORAGE_KEY = "sky.sessionId";

export const getStoredSessionId = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

export const storeSessionId = (id: string): void => {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* storage unavailable (private mode) - session lives in memory only */
  }
};

export const clearStoredSessionId = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
};

/** Status codes that mean "this stored session is no longer valid". */
export const isSessionGone = (status: number): boolean =>
  status === 404 || status === 410;
