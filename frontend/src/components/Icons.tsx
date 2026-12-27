import type { ReactNode } from "react";

type IconProps = {
  size?: number;
};

const Svg = ({
  size = 24,
  children,
}: IconProps & { children: ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

/* ---------- navigation ---------- */

export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 11 12 4l8 7" />
    <path d="M6 10v9h12v-9" />
  </Svg>
);

export const MoodIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.5 14.2c.9 1.1 2 1.6 3.5 1.6s2.6-.5 3.5-1.6" />
    <path d="M9 9.8h.01M15 9.8h.01" />
  </Svg>
);

export const StoriesIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3.5" y="14" width="4" height="6" rx="1.5" />
    <rect x="16.5" y="14" width="4" height="6" rx="1.5" />
  </Svg>
);

export const ChatIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15h-.5A2.5 2.5 0 0 1 5 12.5z" />
  </Svg>
);

export const PenIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z" />
    <path d="m14.5 7.5 3 3" />
  </Svg>
);

/* ---------- small UI ---------- */

export const ChevronIcon = (p: IconProps) => (
  <Svg {...p}>
    {/* points to the start side (left) in RTL: "go forward" */}
    <path d="m14.5 6-6 6 6 6" />
  </Svg>
);

export const LockIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </Svg>
);

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const ExternalIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10 6H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-3" />
    <path d="M14 5h5v5" />
    <path d="m19 5-8 8" />
  </Svg>
);

export const PlayIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
  </Svg>
);

export const ThumbUpIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 11v8H5.5A1.5 1.5 0 0 1 4 17.5v-5A1.5 1.5 0 0 1 5.5 11z" />
    <path d="M8 11 11.5 4.5c1.4 0 2.5 1.1 2.5 2.5V10h4.3a1.7 1.7 0 0 1 1.7 2l-1 5.5A2 2 0 0 1 17 19H8" />
  </Svg>
);

export const ThumbDownIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 13V5H5.5A1.5 1.5 0 0 0 4 6.5v5A1.5 1.5 0 0 0 5.5 13z" />
    <path d="M8 13l3.5 6.5c1.4 0 2.5-1.1 2.5-2.5V14h4.3a1.7 1.7 0 0 0 1.7-2l-1-5.5A2 2 0 0 0 17 5H8" />
  </Svg>
);

/* ---------- content types ---------- */

export const TextIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 4.5h9l3 3v12H6z" />
    <path d="M9 11h6M9 14.5h6" />
  </Svg>
);

export const ActivityIcon = (p: IconProps) => (
  <Svg {...p}>
    {/* leaf */}
    <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z" />
    <path d="M5 19c3-4 6-7 10-9" />
  </Svg>
);

export const AudioIcon = StoriesIcon;

export const MusicIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M9 17.5V6l10-2v11.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <circle cx="16.5" cy="15.5" r="2.5" />
  </Svg>
);

export const VideoIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="6" width="17" height="12" rx="3" />
    <path d="M10.5 9.5v5l4-2.5z" fill="currentColor" />
  </Svg>
);

export const PodcastIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="9" y="3.5" width="6" height="10" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
    <path d="M12 18v2.5M9 20.5h6" />
  </Svg>
);

export const MovieIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="5" width="16" height="14" rx="2.5" />
    <path d="M8 5v14M16 5v14M4 9.5h4M16 9.5h4M4 14.5h4M16 14.5h4" />
  </Svg>
);

export const SeriesIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="7" width="17" height="11.5" rx="2.5" />
    <path d="m8.5 3.5 3.5 3.5 3.5-3.5" />
  </Svg>
);

const typeIcons: Record<string, (p: IconProps) => ReactNode> = {
  TEXT: TextIcon,
  ACTIVITY: ActivityIcon,
  AUDIO: AudioIcon,
  MUSIC: MusicIcon,
  VIDEO: VideoIcon,
  PODCAST: PodcastIcon,
  MOVIE: MovieIcon,
  SERIES: SeriesIcon,
  EXPERIENCE: TextIcon,
};

export const ContentTypeIcon = ({
  type,
  size,
}: {
  type: string;
  size?: number;
}) => {
  const Icon = typeIcons[type] ?? TextIcon;
  return <>{Icon({ size })}</>;
};

export function ClockIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
