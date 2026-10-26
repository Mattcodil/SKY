export const emotions = [
  {
    value: "HAPPY",
    label: "خوشحالم",
    emoji: "😊",
  },
  {
    value: "SAD",
    label: "غمگینم",
    emoji: "😔",
  },
  {
    value: "ANXIETY",
    label: "مضطربم",
    emoji: "😰",
  },
  {
    value: "ANGER",
    label: "عصبانی‌ام",
    emoji: "😡",
  },
  {
    value: "LONELINESS",
    label: "تنها هستم",
    emoji: "🥺",
  },
  {
    value: "STRESS",
    label: "استرس دارم",
    emoji: "😣",
  },
  {
    value: "EXHAUSTION",
    label: "خسته‌ام",
    emoji: "😩",
  },
  {
    value: "NEUTRAL",
    label: "معمولی‌ام",
    emoji: "😐",
  },
] as const;

export type EmotionValue = (typeof emotions)[number]["value"];