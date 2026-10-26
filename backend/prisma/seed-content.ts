import { prisma } from "../src/config/prisma";

async function main() {
  console.log("=== SEED CONTENT START ===");

  // پاک کردن داده‌های تست قبلی
  await prisma.contentMood.deleteMany();
  await prisma.contentState.deleteMany();
  await prisma.contentContext.deleteMany();
  await prisma.content.deleteMany();

  // --------------------------------------------------
  // 1. NORMAL - SAD
  // --------------------------------------------------

  await prisma.content.create({
    data: {
      title: "یک لحظه آرام",
      description:
        "یک محتوای کوتاه برای زمانی که احساس ناراحتی می‌کنی.",
      type: "TEXT",
      status: "PUBLISHED",
      minSafetyLevel: "NORMAL",
      minIntensity: 1,
      maxIntensity: 3,

      moods: {
        create: [
          {
            emotion: "SAD",
          },
        ],
      },

      states: {
        create: [
          {
            state: "SADNESS",
          },
        ],
      },
    },
  });

  // --------------------------------------------------
  // 2. ELEVATED - SAD + MENTAL_TIREDNESS
  // --------------------------------------------------

  await prisma.content.create({
    data: {
      title: "ذهن خسته به یک مکث نیاز دارد",
      description:
        "یک فعالیت کوتاه برای کاهش فشار ذهنی و ایجاد فاصله.",
      type: "ACTIVITY",
      status: "PUBLISHED",
      minSafetyLevel: "ELEVATED",
      minIntensity: 3,
      maxIntensity: 5,

      moods: {
        create: [
          {
            emotion: "SAD",
          },
        ],
      },

      states: {
        create: [
          {
            state: "MENTAL_TIREDNESS",
          },
        ],
      },

      contexts: {
        create: [
          {
            context: "STUDY",
          },
        ],
      },
    },
  });

  // --------------------------------------------------
  // 3. ELEVATED - ANXIETY
  // --------------------------------------------------

  await prisma.content.create({
    data: {
      title: "چند دقیقه فاصله",
      description:
        "یک تمرین کوتاه برای زمانی که فشار روانی زیادی احساس می‌کنی.",
      type: "ACTIVITY",
      status: "PUBLISHED",
      minSafetyLevel: "ELEVATED",
      minIntensity: 3,
      maxIntensity: 5,

      moods: {
        create: [
          {
            emotion: "ANXIETY",
          },
        ],
      },
    },
  });

  // --------------------------------------------------
  // 4. CRISIS
  // --------------------------------------------------

  await prisma.content.create({
    data: {
      title: "حمایت فوری",
      description:
        "در شرایط بحرانی، اولویت با دریافت حمایت انسانی است.",
      type: "TEXT",
      status: "PUBLISHED",
      minSafetyLevel: "CRISIS",
      minIntensity: 1,
      maxIntensity: 5,

      moods: {
        create: [
          {
            emotion: "SAD",
          },
        ],
      },

      states: {
        create: [
          {
            state: "HOPELESSNESS",
          },
        ],
      },
    },
  });

  // --------------------------------------------------
  // 5. STUDY + SAD
  // --------------------------------------------------

  await prisma.content.create({
    data: {
      title: "یک قدم کوچک برای درس",
      description:
        "وقتی فشار درس زیاد شده، فقط یک قدم کوچک انتخاب کن.",
      type: "ACTIVITY",
      status: "PUBLISHED",
      minSafetyLevel: "NORMAL",
      minIntensity: 1,
      maxIntensity: 5,

      moods: {
        create: [
          {
            emotion: "SAD",
          },
        ],
      },

      contexts: {
        create: [
          {
            context: "STUDY",
          },
        ],
      },

      states: {
        create: [
          {
            state: "ACADEMIC_STRESS",
          },
        ],
      },
    },
  });

  console.log("=== SEED CONTENT DONE ===");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
