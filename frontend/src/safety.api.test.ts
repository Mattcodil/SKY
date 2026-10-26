import { analyzeSafety } from "./api/skyApi";

async function test() {
  const result = await analyzeSafety({
    message: "امروز حالم خوبه.",
  });

  console.log("SAFETY API TEST:", result);
}

test().catch((error) => {
  console.error("SAFETY API TEST FAILED:", error);
});