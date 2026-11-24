/**
 * The sky behind every screen changes with how the person feels.
 * Each mood maps to a "weather" key that App.css styles via [data-mood].
 */
export type SkyMood =
  | "DEFAULT"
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
