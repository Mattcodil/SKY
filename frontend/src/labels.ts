/** Persian labels for values the API returns as English enums. */

export const safetyLevelLabels: Record<string, string> = {
  NORMAL: "آرام",
  ELEVATED: "نیاز به توجه",
  CRISIS: "نیاز به کمک فوری",
};

export const contentTypeLabels: Record<string, string> = {
  TEXT: "📝 متن",
  ACTIVITY: "🧘 تمرین کوتاه",
  AUDIO: "🎧 صوت",
  MUSIC: "🎵 موسیقی",
  VIDEO: "🎬 ویدیو",
  PODCAST: "🎙️ پادکست",
  MOVIE: "🍿 فیلم",
  SERIES: "📺 سریال",
};

export const labelForSafetyLevel = (level: string): string =>
  safetyLevelLabels[level] ?? level;

export const labelForContentType = (type: string): string =>
  contentTypeLabels[type] ?? type;
