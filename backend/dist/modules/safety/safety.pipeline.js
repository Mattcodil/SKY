"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSafetyPipeline = void 0;
const ai_analyzer_1 = require("./ai.analyzer");
const safety_engine_1 = require("./safety.engine");
const safety_actions_1 = require("./safety.actions");
const runSafetyPipeline = (message, intensity, session) => {
    const analysis = (0, ai_analyzer_1.analyzeMessage)(message, intensity);
    const decision = (0, safety_engine_1.assessSafety)(analysis, session);
    const actions = (0, safety_actions_1.resolveSafetyActions)(decision);
    return {
        analysis,
        decision,
        actions,
    };
};
exports.runSafetyPipeline = runSafetyPipeline;
