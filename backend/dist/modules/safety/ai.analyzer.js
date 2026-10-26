"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeMessage = void 0;
const analyzeMessage = (message, intensity) => {
    const normalizedMessage = message.trim();
    /*
     * Analyzer فقط مسئول تحلیل متن است.
     *
     * intensity از Check-in می‌آید و نباید
     * دوباره از متن حدس زده شود.
     */
    const crisisPatterns = [
        /خودکشی/,
        /خودمو بکشم/,
        /خودم رو بکشم/,
        /به خودم آسیب/,
        /نمی.?خوام زنده باشم/,
    ];
    const elevatedPatterns = [
        /حالم بده/,
        /خیلی خسته/,
        /فرسوده/,
        /ناامید/,
        /اضطراب/,
        /استرس/,
    ];
    let riskIntent = "NONE";
    let confidence = 0.90;
    if (crisisPatterns.some((pattern) => pattern.test(normalizedMessage))) {
        riskIntent = "HIGH";
        confidence = 0.95;
    }
    else if (elevatedPatterns.some((pattern) => pattern.test(normalizedMessage))) {
        riskIntent = "LOW";
        confidence = 0.85;
    }
    return {
        riskIntent,
        confidence,
        intensity,
    };
};
exports.analyzeMessage = analyzeMessage;
