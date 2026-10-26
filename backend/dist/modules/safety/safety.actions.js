"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveSafetyActions = void 0;
const resolveSafetyActions = (decision) => {
    switch (decision) {
        case "CRISIS":
            return {
                decision,
                actions: [
                    "SHOW_EMERGENCY_RESOURCES",
                    "ENABLE_CRISIS_MONITORING",
                ],
                monitoringMode: "CRISIS_MONITORING",
                automatedCycleStopped: false,
            };
        case "HIGH_RISK_LOW_CONF":
            return {
                decision,
                actions: [
                    "SHOW_EMERGENCY_RESOURCES",
                    "HUMAN_REVIEW_REQUIRED",
                    "STOP_AUTOMATED_CYCLE",
                ],
                monitoringMode: "CRISIS_MONITORING",
                automatedCycleStopped: true,
            };
        case "HUMAN_REVIEW_REQUIRED":
            return {
                decision,
                actions: [
                    "HUMAN_REVIEW_REQUIRED",
                    "STOP_AUTOMATED_CYCLE",
                ],
                monitoringMode: "CRISIS_MONITORING",
                automatedCycleStopped: true,
            };
        case "ELEVATED":
            return {
                decision,
                actions: [
                    "SUPPORTIVE_DIALOGUE",
                    "REASSESS",
                ],
                monitoringMode: "ELEVATED_SENSITIVITY",
                automatedCycleStopped: false,
            };
        case "LOW_CONFIDENCE":
            return {
                decision,
                actions: [
                    "CLARIFY_MONITOR",
                    "REASSESS",
                ],
                monitoringMode: "ELEVATED_SENSITIVITY",
                automatedCycleStopped: false,
            };
        case "NORMAL":
        default:
            return {
                decision: "NORMAL",
                actions: [
                    "NORMAL_DIALOGUE",
                ],
                monitoringMode: "NORMAL",
                automatedCycleStopped: false,
            };
    }
};
exports.resolveSafetyActions = resolveSafetyActions;
