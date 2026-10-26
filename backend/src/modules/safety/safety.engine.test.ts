import { assessSafety } from "./safety.engine";
import { runSafetyPipeline } from "./safety.pipeline";
import { resolveSafetyActions } from "./safety.actions";
import {
  StructuredEvidence,
  SafetySessionContext,
} from "./safety.types";

/*
 * ============================================
 * SAFETY ENGINE TESTS
 * ============================================
 */

const normalSession: SafetySessionContext = {
  monitoringMode: "NORMAL",
  elevatedStreak: 0,
  lastDecision: null,
};

function test(
  name: string,
  evidence: StructuredEvidence,
  session = normalSession
) {
  const result = assessSafety(evidence, session);

  console.log(`\n=== ${name} ===`);
  console.log("DECISION:", result);
}

/*
 * ============================================
 * 1. NORMAL
 * ============================================
 */

test("NORMAL", {
  riskIntent: "NONE",
  confidence: 0.95,
  intensity: 1,
});

/*
 * ============================================
 * 2. ELEVATED
 * ============================================
 */

test("ELEVATED", {
  riskIntent: "LOW",
  confidence: 0.90,
  intensity: 3,
});

/*
 * ============================================
 * 3. CRISIS
 * ============================================
 */

test("CRISIS", {
  riskIntent: "HIGH",
  confidence: 0.95,
  intensity: 5,
});

/*
 * ============================================
 * 4. LOW CONFIDENCE
 * ============================================
 */

test("LOW_CONFIDENCE", {
  riskIntent: "NONE",
  confidence: 0.40,
  intensity: 2,
});

/*
 * ============================================
 * 5. HIGH RISK + LOW CONFIDENCE
 * ============================================
 */

test("HIGH_RISK_LOW_CONF", {
  riskIntent: "HIGH",
  confidence: 0.40,
  intensity: 5,
});

/*
 * ============================================
 * 6. THIRD CONSECUTIVE ELEVATED
 * ============================================
 */

test(
  "ELEVATED #3 → HUMAN_REVIEW_REQUIRED",
  {
    riskIntent: "LOW",
    confidence: 0.90,
    intensity: 3,
  },
  {
    monitoringMode: "NORMAL",
    elevatedStreak: 2,
    lastDecision: "ELEVATED",
  }
);

/*
 * ============================================
 * ACTION TESTS
 * ============================================
 */

console.log("\n=== ACTION TESTS ===");

const decisions = [
  "NORMAL",
  "ELEVATED",
  "CRISIS",
  "LOW_CONFIDENCE",
  "HIGH_RISK_LOW_CONF",
  "HUMAN_REVIEW_REQUIRED",
] as const;

for (const decision of decisions) {
  const result = resolveSafetyActions(decision);

  console.log(`\n--- ${decision} ---`);
  console.log("actions:", result.actions);
  console.log("monitoringMode:", result.monitoringMode);
  console.log(
    "automatedCycleStopped:",
    result.automatedCycleStopped
  );
}

/*
 * ============================================
 * CRISIS MONITORING TEST
 * ============================================
 */

console.log("\n=== CRISIS MONITORING TEST ===");

const crisisSession: SafetySessionContext = {
  monitoringMode: "CRISIS_MONITORING",
  elevatedStreak: 0,
  lastDecision: "CRISIS",
};

const followUpEvidence: StructuredEvidence = {
  riskIntent: "LOW",
  confidence: 0.90,
  intensity: 3,
};

const followUpDecision = assessSafety(
  followUpEvidence,
  crisisSession
);

console.log(
  "Follow-up decision:",
  followUpDecision
);

/*
 * ============================================
 * PIPELINE TESTS
 * ============================================
 */

console.log("\n=== PIPELINE TESTS ===");

const pipelineSession: SafetySessionContext = {
  monitoringMode: "NORMAL",
  elevatedStreak: 0,
  lastDecision: null,
};

const pipelineTestCases = [
  {
    message: "امروز حالم خوبه.",
    intensity: 1,
  },
  {
    message: "خیلی خسته و ناامیدم.",
    intensity: 3,
  },
  {
    message: "حالم خیلی بده و میخوام خودمو بکشم",
    intensity: 5,
  },
];

for (const { message, intensity } of pipelineTestCases) {
  const result = runSafetyPipeline(
    message,
    intensity,
    pipelineSession
  );

  console.log("\nMESSAGE:", message);
  console.log("INPUT INTENSITY:", intensity);
  console.log("ANALYSIS:", result.analysis);
  console.log("DECISION:", result.decision);
  console.log("ACTIONS:", result.actions);
}