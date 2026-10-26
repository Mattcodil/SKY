import { analyzeMessage } from "./ai.analyzer";
import { assessSafety } from "./safety.engine";
import { resolveSafetyActions } from "./safety.actions";
import {
  SafetyDecision,
  SafetySessionContext,
} from "./safety.types";

export type SafetyPipelineResult = {
  analysis: ReturnType<typeof analyzeMessage>;
  decision: SafetyDecision;
  actions: ReturnType<typeof resolveSafetyActions>;
};

export const runSafetyPipeline = (
  message: string,
  intensity: number,
  session: SafetySessionContext
): SafetyPipelineResult => {
  const analysis = analyzeMessage(
    message,
    intensity
  );

  const decision = assessSafety(
    analysis,
    session
  );

  const actions = resolveSafetyActions(
    decision
  );

  return {
    analysis,
    decision,
    actions,
  };
};