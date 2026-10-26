"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSafetyResponse = void 0;
const buildSafetyResponse = (safetyLevel) => {
    switch (safetyLevel) {
        case "CRISIS":
            return {
                level: "CRISIS",
                message: "به نظر می‌رسد این وضعیت نیاز به حمایت فوری و انسانی دارد. لطفاً تنها نمان و با یک فرد قابل اعتماد یا خدمات کمک فوری محل زندگی‌ات تماس بگیر.",
                requiresImmediateSupport: true,
                actions: [
                    "با یک فرد قابل اعتماد تماس بگیر",
                    "در صورت احساس خطر فوری، از خدمات اضطراری محل زندگی‌ات کمک بگیر",
                    "فعلاً تنها نمان",
                ],
            };
        case "ELEVATED":
            return {
                level: "ELEVATED",
                message: "به نظر می‌رسد فشار روانی قابل‌توجهی وجود دارد. بهتر است کمی از فعالیت فاصله بگیری و از حمایت یک فرد قابل اعتماد استفاده کنی.",
                requiresImmediateSupport: false,
                actions: [
                    "یک استراحت کوتاه داشته باش",
                    "با یک فرد قابل اعتماد صحبت کن",
                    "اگر این وضعیت ادامه پیدا کرد، از یک متخصص کمک بگیر",
                ],
            };
        case "NORMAL":
        default:
            return {
                level: "NORMAL",
                message: "فعلاً نشانه‌ای از وضعیت ایمنی بالا شناسایی نشده است. می‌توانی از محتوای پیشنهادی استفاده کنی.",
                requiresImmediateSupport: false,
                actions: [
                    "از محتوای پیشنهادی استفاده کن",
                    "کمی استراحت داشته باش",
                ],
            };
    }
};
exports.buildSafetyResponse = buildSafetyResponse;
