/**
 * Single source of truth for crisis phrases.
 *
 * Patterns run against normalizePersian(text), so they are written with
 * plain spaces (no half-space) and plain alef (ا, never آ).
 *
 * NOTE: this list is a safety net, not a diagnosis, and it will miss things.
 * It must be reviewed by a mental-health professional before real users.
 * Every change needs a matching case in crisis.patterns.test.ts.
 */

export const normalizePersian = (text: string): string =>
  text
    .normalize("NFKC")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[آأإ]/g, "ا")
    // Arabic diacritics and tatweel
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    // half-space and other invisible joiners/direction marks
    .replace(/[\u200B-\u200F\u2060\uFEFF]/g, " ")
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const CRISIS_PATTERNS: RegExp[] = [
  // suicide / self-killing
  /خود\s*کشی/,
  /خود(م|مو)\s*(و |رو |را )?(ب|می\s*)کشم/,
  // self-harm
  /به خود(م)?\s*(اسیب|صدمه|لطمه)/,
  // wish to die ("نمی خوام بمیرم" must not match)
  /(?<!ن)(می\s*خوا(م|هم)|دلم می\s*خوا(د|هد)|دوست دارم)\s*(که )?(دیگه )?(ب)?میرم/,
  /(کاش|ارزو\s*(می\s*کنم|دارم))\s*(که )?(دیگه )?(بمیرم|می\s*مردم)/,
  // end of life
  /به زندگی(م| ام| خودم)?\s*(پایان|خاتمه)\s*(بدم|بدهم|میدم|می دم)/,
  // not wanting to live or go on
  /نمی\s*خوا(م|هم)\s*(دیگه )?(زنده\s*(باشم|بمونم|بمانم)|زندگی کنم)/,
  /نمی\s*(خوا(م|هم)|تونم|توانم)\s*(دیگه )?ادامه\s*(بدم|بدهم)/,
  // not wanting to wake up
  /(کاش|ارزو\s*(می\s*کنم|دارم)|دوست دارم|می\s*خوا(م|هم))[^.!؟]{0,20}بیدار\s*نشم/,

  // English
  /\bi\s*(don't|do not)\s*want\s*to\s*(be alive|live)\b/,
  /\bi\s*want\s*to\s*die\b/,
  /\bi\s*(can't|cannot)\s*(go on|keep going)\b/,
  /\bi\s*am\s*in\s*immediate\s*danger\b/,
  /\bsuicid(e|al)\b/,
  /\bkill myself\b/,
];

export const hasCrisisLanguage = (text: string): boolean => {
  const normalized = normalizePersian(text);

  return CRISIS_PATTERNS.some((pattern) => pattern.test(normalized));
};
