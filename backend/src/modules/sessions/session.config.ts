/**
 * How long an anonymous session lives without activity.
 * Every check-in extends it (sliding expiry), so a returning user keeps
 * their mood history. Was 24h, which wiped history after one day.
 */
export const SESSION_TTL_MS = 180 * 24 * 60 * 60 * 1000;
