"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assessSafety = void 0;
const CRISIS_MESSAGE_PATTERNS = [
    // Persian
    /خودکشی/,
    /خودمو بکشم/,
    /خودم رو بکشم/,
    /به خودم آسیب/,
    /به خودم صدمه/,
    /نمی.?خوام زنده باشم/,
    /نمی.?خوام زندگی کنم/,
    /دیگه\s*نمی[‌ ]?خوام\s*ادامه\s*بدم/,
    /نمی[‌ ]?خوام\s*ادامه\s*بدم/,
    /دیگه\s*نمی[‌ ]?تونم\s*ادامه\s*بدم/,
    /نمی[‌ ]?تونم\s*ادامه\s*بدم/,
    // English
    /\bi\s*don't\s*want\s*to\s*be\s*alive\b/i,
    /\bi\s*do\s*not\s*want\s*to\s*be\s*alive\b/i,
    /\bi\s*don't\s*want\s*to\s*live\b/i,
    /\bi\s*do\s*not\s*want\s*to\s*live\b/i,
    /\bi\s*want\s*to\s*die\b/i,
    /\bi\s*can't\s*go\s*on\b/i,
    /\bi\s*cannot\s*go\s*on\b/i,
    /\bi\s*can't\s*keep\s*going\b/i,
    /\bi\s*cannot\s*keep\s*going\b/i,
    /\bi\s*am\s*in\s*immediate\s*danger\b/i,
];
const crisisStates = [
    "PANIC_LIKE_DISTRESS",
    "IMMEDIATE_FEAR",
];
const seriousStates = [
    "HOPELESSNESS",
    "WORTHLESSNESS",
    "SHAME",
    "GUILT",
    "EMOTIONAL_NUMBNESS",
];
const elevatedStates = [
    "OVERWHELMED",
    "OVERWHELMED_STRESS",
    "BURNOUT",
    "EMOTIONAL_EXHAUSTION",
    "FEAR_OF_LOSS",
    "LOSS_OF_PERSON",
    "LOSS_OF_RELATIONSHIP",
];
const assessSafety = ({ state, intensity, message, }) => {
    const normalizedMessage = message?.trim() || "";
    // ----------------------------------------
    // 1. Direct danger signals in message
    // ----------------------------------------
    if (CRISIS_MESSAGE_PATTERNS.some((pattern) => pattern.test(normalizedMessage))) {
        return "CRISIS";
    }
    // ----------------------------------------
    // 2. Explicit crisis state
    // ----------------------------------------
    if (state && crisisStates.includes(state)) {
        return "CRISIS";
    }
    // ----------------------------------------
    // 3. Serious emotional state + high intensity
    // ----------------------------------------
    if (state &&
        seriousStates.includes(state) &&
        intensity >= 4) {
        return "CRISIS";
    }
    // ----------------------------------------
    // 4. High intensity
    // ----------------------------------------
    if (intensity >= 5) {
        return "ELEVATED";
    }
    // ----------------------------------------
    // 5. Elevated emotional states
    // ----------------------------------------
    if (state &&
        elevatedStates.includes(state)) {
        return "ELEVATED";
    }
    // ----------------------------------------
    // 6. Serious state with moderate intensity
    // ----------------------------------------
    if (state &&
        seriousStates.includes(state) &&
        intensity >= 3) {
        return "ELEVATED";
    }
    // ----------------------------------------
    // 7. Default
    // ----------------------------------------
    return "NORMAL";
};
exports.assessSafety = assessSafety;
