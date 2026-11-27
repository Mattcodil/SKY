/**
 * The sky behind every screen changes with how the person feels.
 * Each mood maps to a "weather" key that App.css styles via [data-mood].
 */
export type SkyMood =
  | "DEFAULT"
  | "MORNING"
  | "DAY"
  | "EVENING"
  | "NIGHT"
  | "HAPPY"
  | "SAD"
  | "ANXIETY"
  | "STRESS"
  | "ANGER"
  | "LONELINESS"
  | "EXHAUSTION";

const known: ReadonlySet<string> = new Set<SkyMood>([
  "HAPPY",
  "SAD",
  "ANXIETY",
  "STRESS",
  "ANGER",
  "LONELINESS",
  "EXHAUSTION",
]);

/** Emotions without their own weather (NEUTRAL, GRIEF, ...) get the calm dawn sky. */
export const moodForEmotion = (
  emotion: string | null | undefined
): SkyMood =>
  emotion && known.has(emotion) ? (emotion as SkyMood) : "DEFAULT";

/**
 * When no emotion is chosen the sky follows the real time of day, so the
 * app greets people with the light they are actually living in.
 */
export const timeOfDaySky = (date: Date = new Date()): SkyMood => {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) return "MORNING";
  if (hour >= 12 && hour < 17) return "DAY";
  if (hour >= 17 && hour < 20) return "EVENING";
  return "NIGHT";
};

export const greetingForNow = (date: Date = new Date()): string => {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) return "صبح بخیر";
  if (hour >= 12 && hour < 17) return "ظهر بخیر";
  if (hour >= 17 && hour < 20) return "عصر بخیر";
  return "شب بخیر";
};
