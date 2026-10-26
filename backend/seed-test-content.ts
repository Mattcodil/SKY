import { prisma } from "./src/config/prisma";

async function main() {
  const content = await prisma.content.create({
    data: {
      title: "یک استراحت کوتاه برای ذهن خسته",
      description:
        "یک ویدیوی کوتاه و آرام برای زمانی که بعد از مطالعه احساس خستگی ذهنی می‌کنی.",
      url: "https://example.com/test-video",

      type: "VIDEO",
      status: "PUBLISHED",

      durationSeconds: 300,

      minIntensity: 3,
      maxIntensity: 6,

      moods: {
        create: {
          emotion: "SAD",
        },
      },

      states: {
        create: {
          state: "MENTAL_TIREDNESS",
        },
      },

      contexts: {
        create: {
          context: "STUDY",
        },
      },
    },

    include: {
      moods: true,
      states: true,
      contexts: true,
    },
  });

  console.log("Created content:");
  console.log(JSON.stringify(content, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });