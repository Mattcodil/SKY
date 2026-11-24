import type { SkyMood } from "../sky";

type Props = {
  mood: SkyMood;
  compact?: boolean;
};

/**
 * Decorative sky at the top of every screen. It is the app's one
 * expressive element: its colours, light and clouds follow the mood.
 */
export default function SkyBand({ mood, compact = false }: Props) {
  return (
    <header
      className={`sky ${compact ? "sky-compact" : ""}`}
      data-mood={mood}
    >
      <div className="sky-stars" aria-hidden="true" />
      <div className="sky-orb" aria-hidden="true" />
      <div className="sky-cloud sky-cloud-a" aria-hidden="true" />
      <div className="sky-cloud sky-cloud-b" aria-hidden="true" />
      <div className="sky-cloud sky-cloud-c" aria-hidden="true" />
      <div className="sky-rain" aria-hidden="true" />

      <p className="sky-brand">Sky</p>
    </header>
  );
}
