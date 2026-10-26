export type RiskIntent =
  | "NONE"
  | "LOW"
  | "HIGH";

export type StructuredEvidence = {
  riskIntent: RiskIntent;
  confidence: number;
  intensity: number;
};

export type SafetyMonitoringMode =
  | "NORMAL"
  | "ELEVATED_SENSITIVITY"
  | "CRISIS_MONITORING";

export type SafetyDecision =
  | "NORMAL"
  | "ELEVATED"
  | "CRISIS"
  | "LOW_CONFIDENCE"
  | "HIGH_RISK_LOW_CONF"
  | "HUMAN_REVIEW_REQUIRED";

export type SafetySessionContext = {
  monitoringMode: SafetyMonitoringMode;
  elevatedStreak: number;
  lastDecision: SafetyDecision | null;
};

export type AIAnalysisResult = {
  riskIntent: RiskIntent;
  confidence: number;
  intensity: number;
};