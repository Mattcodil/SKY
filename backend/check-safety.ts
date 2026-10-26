import { prisma } from "./src/config/prisma";
import { recommendContent } from "./src/modules/content/content.service";

async function main() {
  const result = await recommendContent({
    emotion: "SAD",
    state: "MENTAL_TIREDNESS",
    context: "STUDY",
    intensity: 4,
    safetyLevel: "CRISIS",
  });

  console.log("\n=== RECOMMENDATION RESULT ===");

  for (const content of result) {
    console.log(
      `${content.title} -> ${content.minSafetyLevel} -> score=${content.score}`
    );
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());