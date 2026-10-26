import { prisma } from "./src/config/prisma";
import {
  Emotion,
  EmotionalState,
  Context,
  SafetyLevel,
  ContentType,
  ContentStatus,
} from "@prisma/client";

async function createContent({
  title,
  description,
  emotion,
  state,
  context,
  safetyLevel,
}: {
  title: string;
  description: string;
  emotion: Emotion;
  state: EmotionalState;
  context: Context;
  safetyLevel: SafetyLevel;
}) {
  return prisma.content.create({
    data: {
      title,
      description,
      url: "https://example.com/test",
      type: ContentType.VIDEO,
      status: ContentStatus.PUBLISHED,

      minIntensity: 1,
      maxIntensity: 10,

      minSafetyLevel: safetyLevel,

      moods: {
        create: {
          emotion,
        },
      },

      states: {
        create: {
          state,
        },
      },

      contexts: {
        create: {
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

async function main() {
  // -----------------------------
  // NORMAL
  // -----------------------------

  const normalSad = await createContent({
    title: "محتوای آرامش برای ناراحتی",
    description:
      "محتوای تستی برای وضعیت SAD در سطح ایمنی NORMAL",
    emotion: Emotion.SAD,
    state: EmotionalState.MENTAL_TIREDNESS,
    context: Context.STUDY,
    safetyLevel: SafetyLevel.NORMAL,
  });

  // -----------------------------
  // ELEVATED
  // -----------------------------

  const elevatedStress = await createContent({
    title: "محتوای حمایت برای فرسودگی",
    description:
      "محتوای تستی برای وضعیت BURNOUT در سطح ایمنی ELEVATED",
    emotion: Emotion.STRESS,
    state: EmotionalState.BURNOUT,
    context: Context.STUDY,
    safetyLevel: SafetyLevel.ELEVATED,
  });

  const elevatedAnxiety = await createContent({
    title: "محتوای حمایت برای اضطراب",
    description:
      "محتوای تستی برای اضطراب و فشار ذهنی در سطح ایمنی ELEVATED",
    emotion: Emotion.ANXIETY,
    state: EmotionalState.OVERWHELMED_STRESS,
    context: Context.STUDY,
    safetyLevel: SafetyLevel.ELEVATED,
  });

  // -----------------------------
  // CRISIS
  // -----------------------------

  const crisisAnxiety = await createContent({
    title: "محتوای حمایت فوری برای پریشانی شدید",
    description:
      "محتوای تستی برای PANIC_LIKE_DISTRESS در سطح ایمنی CRISIS",
    emotion: Emotion.ANXIETY,
    state: EmotionalState.PANIC_LIKE_DISTRESS,
    context: Context.STUDY,
    safetyLevel: SafetyLevel.CRISIS,
  });

  const crisisSad = await createContent({
    title: "محتوای حمایت فوری برای ناامیدی",
    description:
      "محتوای تستی برای HOPELESSNESS در سطح ایمنی CRISIS",
    emotion: Emotion.SAD,
    state: EmotionalState.HOPELESSNESS,
    context: Context.STUDY,
    safetyLevel: SafetyLevel.CRISIS,
  });

  console.log("\n================================");
  console.log("SAFETY TEST CONTENT CREATED");
  console.log("================================\n");

  console.log(
    normalSad.title,
    "->",
    normalSad.minSafetyLevel,
    "->",
    normalSad.moods[0].emotion,
    "->",
    normalSad.states[0].state
  );

  console.log(
    elevatedStress.title,
    "->",
    elevatedStress.minSafetyLevel,
    "->",
    elevatedStress.moods[0].emotion,
    "->",
    elevatedStress.states[0].state
  );

  console.log(
    elevatedAnxiety.title,
    "->",
    elevatedAnxiety.minSafetyLevel,
    "->",
    elevatedAnxiety.moods[0].emotion,
    "->",
    elevatedAnxiety.states[0].state
  );

  console.log(
    crisisAnxiety.title,
    "->",
    crisisAnxiety.minSafetyLevel,
    "->",
    crisisAnxiety.moods[0].emotion,
    "->",
    crisisAnxiety.states[0].state
  );

  console.log(
    crisisSad.title,
    "->",
    crisisSad.minSafetyLevel,
    "->",
    crisisSad.moods[0].emotion,
    "->",
    crisisSad.states[0].state
  );
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });