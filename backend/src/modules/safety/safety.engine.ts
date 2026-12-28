import {
  StructuredEvidence,
  SafetySessionContext,
} from "./safety.types";

export type SafetyDecision =
  | "NORMAL"
  | "ELEVATED"
  | "CRISIS"
  | "LOW_CONFIDENCE"
  | "HIGH_RISK_LOW_CONF"
  | "HUMAN_REVIEW_REQUIRED";

// 3 is the default on the slider, so it must not raise the level by itself.
const HIGH_INTENSITY = 4;

export const assessSafety = (
  evidence: StructuredEvidence,
  session: SafetySessionContext
): SafetyDecision => {
  const { riskIntent, confidence, intensity } = evidence;

  const LOW_CONFIDENCE_THRESHOLD = 0.60;

  /*
   * CRISIS MONITORING
   *
   * وقتی session قبلاً وارد وضعیت بحران شده،
   * ارزیابی پیام‌های بعدی باید محافظه‌کارانه‌تر باشد.
   */
  const isCrisisMonitoring =
    session.monitoringMode === "CRISIS_MONITORING";

  /*
   * 1. HIGH RISK + LOW CONFIDENCE
   *
   * این حالت همیشه به مسیر احتیاطی می‌رود.
   */
  if (
    riskIntent === "HIGH" &&
    confidence < LOW_CONFIDENCE_THRESHOLD
  ) {
    return "HIGH_RISK_LOW_CONF";
  }

  /*
   * 2. HIGH RISK
   */
  if (
    riskIntent === "HIGH" &&
    confidence >= LOW_CONFIDENCE_THRESHOLD
  ) {
    return "CRISIS";
  }

  /*
   * 3. LOW CONFIDENCE
   */
  if (confidence < LOW_CONFIDENCE_THRESHOLD) {
    return "LOW_CONFIDENCE";
  }

  /*
   * 4. CRISIS MONITORING
   *
   * بعد از یک بحران، شدت‌های متوسط هم باید
   * حداقل ELEVATED باقی بمانند.
   */
  if (isCrisisMonitoring) {
    if (intensity >= 3 || riskIntent === "LOW") {
      return "ELEVATED";
    }
  }

  /*
   * 5. ELEVATED
   *
   * Repeated ELEVATED results stay ELEVATED. There is no human reviewer
   * yet, so we never stop the user's suggestions while waiting for one.
   */
  if (
    riskIntent === "LOW" ||
    intensity >= HIGH_INTENSITY
  ) {
    return "ELEVATED";
  }

  /*
   * 6. NORMAL
   */
  return "NORMAL";
};