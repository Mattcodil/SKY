import {
  Emotion,
  EmotionalState,
  Context,
  SafetyLevel,
} from "@prisma/client";

export interface ContentRecommendationInput {
  emotion: Emotion;
  state?: EmotionalState | null;
  context?: Context | null;
  intensity: number;
  safetyLevel: SafetyLevel;
}