import { prisma } from "./src/config/prisma";
import { recommendContent } from "./src/modules/content/content.service";

async function main() {
  console.log("=== CONTENT RECOMMENDATION TEST ===");

  const result = await recommendContent({
    emotion: "SAD",
    state: "MENTAL_TIREDNESS",
    context: "STUDY",
    intensity: 4,
    safetyLevel: "ELEVATED",
  });

  console.log("\nRESULT COUNT:", result.length);

  for (const content of result) {
    console.log("\n--------------------");

    console.log("TITLE:", content.title);
    console.log("TYPE:", content.type);
    console.log(
      "SAFETY:",
      content.minSafetyLevel
    );
    console.log(
      "MIN INTENSITY:",
      content.minIntensity
    );
    console.log(
      "MAX INTENSITY:",
      content.maxIntensity
    );
    console.log("SCORE:", content.score);

    console.log(
      "MOODS:",
      content.moods.map(
        (mood) => mood.emotion
      )
    );

    console.log(
      "STATES:",
      content.states.map(
        (state) => state.state
      )
    );

    console.log(
      "CONTEXTS:",
      content.contexts.map(
        (context) => context.context
      )
    );
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });