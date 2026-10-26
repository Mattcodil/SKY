"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateResponse = generateResponse;
const responses = {
    SAD: [
        {
            type: "message",
            title: "امروز لازم نیست همه‌چیز رو درست کنی",
            description: "گاهی فقط گذروندن یک لحظه سخت، خودش کافیه.",
        },
        {
            type: "activity",
            title: "یک کار کوچک",
            description: "یک لیوان آب بخور، چند قدم راه برو یا چند دقیقه در یک جای آرام بشین.",
        },
        {
            type: "conversation",
            title: "اگر دوست داری حرف بزن",
            description: "لازم نیست همه‌چیز رو مرتب توضیح بدی. هر چیزی که توی ذهنت هست می‌تونی بگی.",
        },
    ],
    ANXIETY: [
        {
            type: "message",
            title: "بیا یک لحظه مکث کنیم",
            description: "لازم نیست همین الان تمام چیزهایی که ذهنت رو درگیر کرده حل کنی.",
        },
        {
            type: "activity",
            title: "چند نفس آرام",
            description: "اگر برات راحت است، چند لحظه روی رفت‌وبرگشت نفست تمرکز کن.",
        },
        {
            type: "conversation",
            title: "چی بیشتر ذهنت رو درگیر کرده؟",
            description: "اگر دوست داری، از چیزی بگو که الان بیشتر از همه باعث نگرانیته.",
        },
    ],
    LONELINESS: [
        {
            type: "message",
            title: "تنهایی گاهی خیلی سنگینه",
            description: "لازم نیست وانمود کنی که حالت خوبه یا همه‌چیز رو تنهایی تحمل کنی.",
        },
        {
            type: "conversation",
            title: "اگر دوست داری، حرف بزن",
            description: "هر چیزی که دلت می‌خواد می‌تونی همین‌جا بنویسی.",
        },
    ],
    ANGER: [
        {
            type: "message",
            title: "اول کمی فاصله بگیریم",
            description: "وقتی احساسات شدید هستند، لازم نیست همان لحظه تصمیم بزرگی بگیری.",
        },
        {
            type: "activity",
            title: "چند دقیقه فاصله",
            description: "اگر امکانش هست، کمی از موقعیت فاصله بگیر و چند دقیقه به خودت فرصت بده.",
        },
        {
            type: "conversation",
            title: "چی باعث عصبانیتت شد؟",
            description: "اگر دوست داری، می‌تونی بگی چه اتفاقی افتاده.",
        },
    ],
    EXHAUSTION: [
        {
            type: "message",
            title: "شاید ذهنت به استراحت نیاز داره",
            description: "لازم نیست همیشه در حال انجام دادن کاری باشی. استراحت هم بخشی از مسیرته.",
        },
        {
            type: "activity",
            title: "یک استراحت کوتاه",
            description: "چند دقیقه از صفحه فاصله بگیر و به چشم‌ها و ذهنت فرصت استراحت بده.",
        },
    ],
    STUDY: [
        {
            type: "message",
            title: "لازم نیست همه‌چیز رو یک‌جا انجام بدی",
            description: "فقط روی قدم بعدی تمرکز کن، نه روی تمام کارهایی که هنوز باقی مونده.",
        },
        {
            type: "activity",
            title: "یک قدم کوچک",
            description: "فقط یک کار کوچک و مشخص برای چند دقیقه آینده انتخاب کن.",
        },
        {
            type: "conversation",
            title: "بیشتر از همه کدوم بخش اذیتت می‌کنه؟",
            description: "اگر دوست داری، می‌تونی درباره فشار درس یا کاری که عقب افتاده حرف بزنی.",
        },
    ],
    POSITIVE: [
        {
            type: "message",
            title: "این حس خوب رو نگه داریم ☀️",
            description: "خوبه که امروز حالت بهتره. می‌تونیم از همین حس خوب برای یک قدم کوچک استفاده کنیم.",
        },
        {
            type: "activity",
            title: "یه چیز خوب برای خودت",
            description: "کاری که دوست داری انجام بده؛ حتی اگر فقط چند دقیقه باشه.",
        },
    ],
    GENERAL: [
        {
            type: "message",
            title: "ببینیم امروز چی می‌گذره",
            description: "لازم نیست دقیق بدونی چه حسی داری. می‌تونیم قدم‌به‌قدم جلو بریم.",
        },
        {
            type: "conversation",
            title: "چی توی ذهنت می‌گذره؟",
            description: "اگر دوست داری، همین‌جا برام بنویس.",
        },
    ],
};
const elevatedResponses = [
    {
        type: "message",
        title: "یک لحظه مکث کنیم",
        description: "به نظر می‌رسه فشار زیادی روی توئه. لازم نیست همین الان همه‌چیز رو حل کنی.",
    },
    {
        type: "activity",
        title: "کمی فاصله بگیر",
        description: "چند دقیقه از چیزی که درگیرت کرده فاصله بگیر و اجازه بده شدت فشار کمی پایین بیاد.",
    },
    {
        type: "conversation",
        title: "می‌خوای درباره‌ش حرف بزنی؟",
        description: "اگر دوست داری، می‌تونی بگی دقیقاً چه چیزی بیشتر از همه اذیتت می‌کنه.",
    },
];
const crisisResponses = [
    {
        type: "message",
        title: "فعلاً لازم نیست همه‌چیز رو حل کنی",
        description: "اولویت الان اینه که تنها نمونه و از یک آدم قابل اعتماد کمک بگیری.",
    },
    {
        type: "conversation",
        title: "اگر دوست داری، همین‌جا بنویس",
        description: "لازم نیست مرتب یا کامل توضیح بدی. هر چیزی که الان درگیرت کرده می‌تونی بنویسی.",
    },
];
function getCategory(emotion, state, context) {
    if (emotion === "SAD" ||
        emotion === "GRIEF" ||
        state === "SADNESS" ||
        state === "EMPTINESS" ||
        state === "CRYING") {
        return "SAD";
    }
    if (emotion === "ANXIETY" ||
        emotion === "FEAR" ||
        state === "GENERAL_WORRY" ||
        state === "OVERTHINKING" ||
        state === "RUMINATION" ||
        state === "FUTURE_WORRY" ||
        state === "UNCERTAINTY" ||
        state === "SOCIAL_ANXIETY" ||
        state === "PERFORMANCE_ANXIETY") {
        return "ANXIETY";
    }
    if (emotion === "LONELINESS" ||
        state === "FEELING_ALONE" ||
        state === "FEELING_UNUNDERSTOOD" ||
        state === "SOCIAL_DISCONNECTION" ||
        state === "MISSING_SOMEONE" ||
        state === "WANTING_CONNECTION") {
        return "LONELINESS";
    }
    if (emotion === "ANGER" ||
        state === "IRRITATION" ||
        state === "FRUSTRATION" ||
        state === "RESENTMENT" ||
        state === "CONFLICT" ||
        state === "INTENSE_ANGER") {
        return "ANGER";
    }
    if (emotion === "EXHAUSTION" ||
        state === "PHYSICAL_TIREDNESS" ||
        state === "MENTAL_TIREDNESS" ||
        state === "EMOTIONAL_EXHAUSTION" ||
        state === "BURNOUT" ||
        state === "LACK_OF_ENERGY" ||
        state === "SLEEP_DEPRIVATION") {
        return "EXHAUSTION";
    }
    if (context === "STUDY" &&
        (state === "ACADEMIC_STRESS" ||
            state === "TIME_PRESSURE")) {
        return "STUDY";
    }
    if (emotion === "HAPPY" ||
        emotion === "MOTIVATION" ||
        emotion === "POSITIVE" ||
        state === "HAPPINESS" ||
        state === "JOY" ||
        state === "CALM" ||
        state === "GRATITUDE" ||
        state === "HOPE" ||
        state === "EXCITEMENT" ||
        state === "CONFIDENCE" ||
        state === "ACCOMPLISHMENT" ||
        state === "LOVE" ||
        state === "CURIOSITY") {
        return "POSITIVE";
    }
    return "GENERAL";
}
function generateResponse(input) {
    const { emotion, state, context, intensity, safetyLevel, } = input;
    // Safety always takes priority over personalization.
    if (safetyLevel === "CRISIS") {
        return crisisResponses.map((response) => ({
            ...response,
        }));
    }
    // Personalization is allowed within elevated safety limits.
    if (safetyLevel === "ELEVATED") {
        const isExhausted = state === "BURNOUT" ||
            state === "EMOTIONAL_EXHAUSTION" ||
            state === "MENTAL_TIREDNESS" ||
            state === "SLEEP_DEPRIVATION";
        if (isExhausted) {
            return responses.EXHAUSTION.map((response) => ({
                ...response,
            }));
        }
        return elevatedResponses.map((response) => ({
            ...response,
        }));
    }
    // NORMAL: personalize according to the user's check-in.
    if (intensity >= 4) {
        return [
            {
                type: "message",
                title: "یک لحظه مکث کنیم",
                description: "به نظر می‌رسه احساساتت نسبتاً شدیده. لازم نیست همین الان همه‌چیز رو حل کنی.",
            },
            {
                type: "conversation",
                title: "چی توی ذهنت می‌گذره؟",
                description: "اگر دوست داری، از چیزی که الان بیشتر از همه درگیرت کرده بگو.",
            },
        ];
    }
    const category = getCategory(emotion, state, context);
    return responses[category].map((response) => ({
        ...response,
    }));
}
