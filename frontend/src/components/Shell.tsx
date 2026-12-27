import { useState } from "react";
import type { ReactNode } from "react";
import SkyBand from "./SkyBand";
import {
  HomeIcon,
  MoodIcon,
  StoriesIcon,
  ChatIcon,
  ClockIcon,
} from "./Icons";
import { timeOfDaySky } from "../sky";
import type { SkyMood } from "../sky";

export type NavPage =
  | "home"
  | "checkin"
  | "stories"
  | "share"
  | "safety-chat"
  | "history"
  | "help"
  | "about";

type Props = {
  page: NavPage;
  mood?: SkyMood;
  compact?: boolean;
  onNavigate: (page: NavPage) => void;
  children: ReactNode;
};

const items: {
  id: NavPage;
  label: string;
  icon: ReactNode;
  /** pages that should highlight this tab */
  also?: NavPage[];
}[] = [
  { id: "home", label: "خانه", icon: <HomeIcon /> },
  { id: "checkin", label: "حال امروز", icon: <MoodIcon /> },
  { id: "history", label: "مسیر من", icon: <ClockIcon /> },
  {
    id: "stories",
    label: "تجربه‌ها",
    icon: <StoriesIcon />,
    also: ["share"],
  },
  { id: "safety-chat", label: "گفت‌وگو", icon: <ChatIcon /> },
];

export default function Shell({
  page,
  mood = "DEFAULT",
  compact = true,
  onNavigate,
  children,
}: Props) {
  // Without a chosen emotion, the sky follows the time of day.
  const [daySky] = useState<SkyMood>(() => timeOfDaySky());
  const skyMood = mood === "DEFAULT" ? daySky : mood;

  return (
    <div className="app">
      <SkyBand
        mood={skyMood}
        compact={compact}
        onHelp={page === "help" ? undefined : () => onNavigate("help")}
      />

      <main className="page">{children}</main>

      <nav className="nav" aria-label="منوی اصلی">
        {items.map((item) => {
          const active =
            item.id === page || item.also?.includes(page);

          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
