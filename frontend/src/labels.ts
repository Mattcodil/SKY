/** Persian labels for values the API returns as English enums. */

export const contentTypeLabels: Record<string, string> = {
  TEXT: "متن",
  ACTIVITY: "تمرین کوتاه",
  AUDIO: "صوتی",
  MUSIC: "موسیقی",
  VIDEO: "ویدیو",
  PODCAST: "پادکست",
  MOVIE: "فیلم",
  SERIES: "سریال",
  EXPERIENCE: "تجربه نوشتاری",
};

export const labelForContentType = (type: string): string =>
  contentTypeLabels[type] ?? type;

/** 5 -> "۵" */
export const fa = (n: number): string => n.toLocaleString("fa-IR");

/** 300 -> "۵ دقیقه", 20 -> "کمتر از ۱ دقیقه", null -> null */
export const formatDuration = (
  seconds: number | null | undefined
): string | null => {
  if (!seconds || seconds <= 0) return null;
  if (seconds < 60) return "کمتر از ۱ دقیقه";
  return `${fa(Math.round(seconds / 60))} دقیقه`;
};

export const emotionLabels: Record<string, string> = {
  HAPPY: "خوب",
  SAD: "غمگین",
  ANXIETY: "مضطرب",
  FEAR: "ترسیده",
  STRESS: "تحت فشار",
  ANGER: "عصبانی",
  LONELINESS: "تنها",
  EXHAUSTION: "خسته",
  SELF_WORTH: "بی‌ارزش",
  MOTIVATION: "بی‌انگیزه",
  RELATIONSHIP: "درگیر رابطه",
  GRIEF: "داغدار",
  NEUTRAL: "نامطمئن",
};

export const labelForEmotion = (e: string): string =>
  emotionLabels[e] ?? e;
