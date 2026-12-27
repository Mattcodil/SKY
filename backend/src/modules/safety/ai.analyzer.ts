import {
  AIAnalysisResult,
  RiskIntent,
} from "./safety.types";
import {
  hasCrisisLanguage,
  normalizePersian,
} from "./crisis.patterns";

export const analyzeMessage = (
  message: string,
  intensity: number
): AIAnalysisResult => {
  const normalizedMessage = normalizePersian(message);

  /*
   * Analyzer فقط مسئول تحلیل متن است.
   *
   * intensity از Check-in می‌آید و نباید
   * دوباره از متن حدس زده شود.
   */

  const elevatedPatterns = [
    /حالم بده/,
    /خیلی خسته/,
    /فرسوده/,
    /ناامید/,
    /اضطراب/,
    /استرس/,
  ];

  let riskIntent: RiskIntent = "NONE";
  let confidence = 0.90;

  if (hasCrisisLanguage(message)) {
    riskIntent = "HIGH";
    confidence = 0.95;
  } else if (
    elevatedPatterns.some((pattern) =>
      pattern.test(normalizedMessage)
    )
  ) {
    riskIntent = "LOW";
    confidence = 0.85;
  }

  return {
    riskIntent,
    confidence,
    intensity,
  };
};