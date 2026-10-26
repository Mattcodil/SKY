"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recommendContent = void 0;
const prisma_1 = require("../../config/prisma");
const client_1 = require("@prisma/client");
const safetyRank = {
    NORMAL: 0,
    ELEVATED: 1,
    CRISIS: 2,
};
const recommendContent = async ({ emotion, state, context, intensity, safetyLevel, }) => {
    const userSafetyRank = safetyRank[safetyLevel];
    const allowedSafetyLevels = safetyLevel === "CRISIS"
        ? ["CRISIS"]
        : safetyLevel === "ELEVATED"
            ? ["NORMAL", "ELEVATED"]
            : ["NORMAL"];
    console.log("SAFETY DEBUG:", {
        userSafetyLevel: safetyLevel,
        allowedSafetyLevels,
    });
    /*
     * Base filters shared by every recommendation query.
     */
    const baseWhere = {
        status: client_1.ContentStatus.PUBLISHED,
        minSafetyLevel: {
            in: allowedSafetyLevels,
        },
        AND: [
            {
                OR: [
                    {
                        minIntensity: null,
                    },
                    {
                        minIntensity: {
                            lte: intensity,
                        },
                    },
                ],
            },
            {
                OR: [
                    {
                        maxIntensity: null,
                    },
                    {
                        maxIntensity: {
                            gte: intensity,
                        },
                    },
                ],
            },
        ],
    };
    /*
     * ----------------------------------------------------
     * 1. Emotion + State + Context
     * ----------------------------------------------------
     */
    let contents = await prisma_1.prisma.content.findMany({
        where: {
            ...baseWhere,
            moods: {
                some: {
                    emotion,
                },
            },
            ...(state
                ? {
                    states: {
                        some: {
                            state,
                        },
                    },
                }
                : {}),
            ...(context
                ? {
                    contexts: {
                        some: {
                            context,
                        },
                    },
                }
                : {}),
        },
        include: {
            moods: true,
            states: true,
            contexts: true,
        },
    });
    /*
     * ----------------------------------------------------
     * 2. Emotion + State
     * ----------------------------------------------------
     */
    if (contents.length === 0 && state) {
        contents = await prisma_1.prisma.content.findMany({
            where: {
                ...baseWhere,
                moods: {
                    some: {
                        emotion,
                    },
                },
                states: {
                    some: {
                        state,
                    },
                },
            },
            include: {
                moods: true,
                states: true,
                contexts: true,
            },
        });
    }
    /*
     * ----------------------------------------------------
     * 3. Emotion + Context
     * ----------------------------------------------------
     */
    if (contents.length === 0 && context) {
        contents = await prisma_1.prisma.content.findMany({
            where: {
                ...baseWhere,
                moods: {
                    some: {
                        emotion,
                    },
                },
                contexts: {
                    some: {
                        context,
                    },
                },
            },
            include: {
                moods: true,
                states: true,
                contexts: true,
            },
        });
    }
    /*
     * ----------------------------------------------------
     * 4. Emotion only
     * ----------------------------------------------------
     */
    if (contents.length === 0) {
        contents = await prisma_1.prisma.content.findMany({
            where: {
                ...baseWhere,
                moods: {
                    some: {
                        emotion,
                    },
                },
            },
            include: {
                moods: true,
                states: true,
                contexts: true,
            },
        });
    }
    /*
     * ----------------------------------------------------
     * 5. Last fallback
     * ----------------------------------------------------
     *
     * Only published content that is safe for the current
     * safety level can reach this point.
     */
    if (contents.length === 0) {
        contents = await prisma_1.prisma.content.findMany({
            where: baseWhere,
            include: {
                moods: true,
                states: true,
                contexts: true,
            },
            orderBy: {
                createdAt: "desc",
            },
            take: 5,
        });
    }
    /*
     * ----------------------------------------------------
     * Ranking
     * ----------------------------------------------------
     */
    const scoredContents = contents.map((content) => {
        let score = 0;
        /*
         * Emotion match
         */
        const emotionMatch = content.moods.some((mood) => mood.emotion === emotion);
        if (emotionMatch) {
            score += 40;
        }
        /*
         * State match
         */
        const stateMatch = !!state &&
            content.states.some((contentState) => contentState.state === state);
        if (stateMatch) {
            score += 30;
        }
        /*
         * Context match
         */
        const contextMatch = !!context &&
            content.contexts.some((contentContext) => contentContext.context === context);
        if (contextMatch) {
            score += 20;
        }
        /*
         * Intensity match
         */
        const intensityMatch = (content.minIntensity === null ||
            content.minIntensity <= intensity) &&
            (content.maxIntensity === null ||
                content.maxIntensity >= intensity);
        if (intensityMatch) {
            score += 10;
        }
        /*
         * Safety match
         *
         * Content with the same safety level as the
         * current user gets the highest safety score.
         *
         * Example:
         *
         * User = CRISIS
         *
         * CRISIS content   -> +30
         * ELEVATED content -> +15
         * NORMAL content   -> +5
         */
        const contentSafetyRank = safetyRank[content.minSafetyLevel];
        if (content.minSafetyLevel === safetyLevel) {
            score += 30;
        }
        else if (contentSafetyRank === userSafetyRank - 1) {
            score += 15;
        }
        else {
            score += 5;
        }
        /*
         * Specificity bonus
         *
         * Content matching more dimensions is preferred.
         */
        if (emotionMatch && stateMatch && contextMatch) {
            score += 15;
        }
        else if (emotionMatch && stateMatch) {
            score += 8;
        }
        else if (emotionMatch && contextMatch) {
            score += 5;
        }
        return {
            ...content,
            score,
        };
    });
    /*
     * Sort:
     *
     * 1. Highest score
     * 2. Newest content
     */
    return scoredContents
        .sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score;
        }
        return (new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime());
    })
        .slice(0, 5);
};
exports.recommendContent = recommendContent;
