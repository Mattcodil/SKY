import type { SkyMood } from "../sky";

type Props = {
  mood: SkyMood;
  compact?: boolean;
  onHelp?: () => void;
};

/**
 * Decorative sky at the top of every screen. It is the app's one
 * expressive element: its colours, light and clouds follow the mood.
 */
export default function SkyBand({ mood, compact = false, onHelp }: Props) {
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

      {onHelp && (
        <button type="button" className="sky-help" onClick={onHelp}>
          کمک فوری
        </button>
      )}
    </header>
  );
}
