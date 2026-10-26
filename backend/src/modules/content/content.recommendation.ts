import { prisma } from "../../config/prisma";
import {
  Emotion,
  EmotionalState,
  Context,
  SafetyLevel,
} from "@prisma/client";
import { ContentRecommendationInput } from "./content.types";

type RecommendationInput = {
  emotion: Emotion;
  state?: EmotionalState;
  context?: Context;
  intensity: number;
  safetyLevel: SafetyLevel;
};
export const recommendContent = async ({
  emotion,
  state,
  context,
  intensity,
  safetyLevel,
}: ContentRecommendationInput) => {
  const baseWhere = {
    status: "PUBLISHED" as const,

    minIntensity: {
      lte: intensity,
    },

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
  };

  // 1. Match کامل
  let contents = await prisma.content.findMany({
    where: {
      ...baseWhere,

      moods: {
        some: { emotion },
      },

      ...(state && {
        states: {
          some: { state },
        },
      }),

      ...(context && {
        contexts: {
          some: { context },
        },
      }),
    },

    include: {
      moods: true,
      states: true,
      contexts: true,
    },
  });

  // 2. اگر چیزی پیدا نشد → Emotion + State
  if (contents.length === 0 && state) {
    contents = await prisma.content.findMany({
      where: {
        ...baseWhere,

        moods: {
          some: { emotion },
        },

        states: {
          some: { state },
        },
      },

      include: {
        moods: true,
        states: true,
        contexts: true,
      },
    });
  }

  // 3. اگر چیزی پیدا نشد → Emotion + Context
  if (contents.length === 0 && context) {
    contents = await prisma.content.findMany({
      where: {
        ...baseWhere,

        moods: {
          some: { emotion },
        },

        contexts: {
          some: { context },
        },
      },

      include: {
        moods: true,
        states: true,
        contexts: true,
      },
    });
  }

  // 4. اگر چیزی پیدا نشد → فقط Emotion
  if (contents.length === 0) {
    contents = await prisma.content.findMany({
      where: {
        ...baseWhere,

        moods: {
          some: { emotion },
        },
      },

      include: {
        moods: true,
        states: true,
        contexts: true,
      },
    });
  }

  // 5. آخرین fallback → محتوای عمومی مناسب شدت
  if (contents.length === 0) {
    contents = await prisma.content.findMany({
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

const safetyRank: Record<SafetyLevel, number> = {
  NORMAL: 0,
  ELEVATED: 1,
  CRISIS: 2,
};

const userSafetyRank = safetyRank[safetyLevel];

contents = contents.filter((content) => {
  const contentSafetyRank = safetyRank[content.minSafetyLevel];

  return contentSafetyRank <= userSafetyRank;
});
  // Ranking
  const rankedContents = contents.map((content) => {
    let score = 0;

    if (
      content.moods.some(
        (item) => item.emotion === emotion
      )
    ) {
      score += 40;
    }

    if (
      state &&
      content.states.some(
        (item) => item.state === state
      )
    ) {
      score += 30;
    }

    if (
      context &&
      content.contexts.some(
        (item) => item.context === context
      )
    ) {
      score += 20;
    }

    score += 10;

    return {
      ...content,
      score,
    };
  });

  rankedContents.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return (
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
    );
  });

  return rankedContents.slice(0, 5);
};