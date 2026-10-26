-- CreateEnum
CREATE TYPE "SafetyMonitoringMode" AS ENUM (
  'NORMAL',
  'ELEVATED_SENSITIVITY',
  'CRISIS_MONITORING'
);

-- CreateEnum
CREATE TYPE "SafetyDecision" AS ENUM (
  'ELEVATED',
  'NORMAL',
  'CRISIS',
  'LOW_CONFIDENCE',
  'HIGH_RISK_LOW_CONF',
  'HUMAN_REVIEW_REQUIRED'
);

-- CreateEnum
CREATE TYPE "StoryType" AS ENUM (
  'TEXT',
  'AUDIO',
  'VIDEO'
);

-- AnonymousSession safety state
ALTER TABLE "AnonymousSession"
ADD COLUMN "safetyElevatedStreak" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "safetyLastDecision" "SafetyDecision",
ADD COLUMN "safetyMonitoringMode" "SafetyMonitoringMode" NOT NULL DEFAULT 'NORMAL';

-- Existing ContentContext rows are preserved.
-- Only the old technical id column is removed because the new schema
-- uses the natural composite primary key.
DROP INDEX "ContentContext_contentId_context_key";

ALTER TABLE "ContentContext"
DROP CONSTRAINT "ContentContext_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "ContentContext_pkey"
PRIMARY KEY ("contentId", "context");

-- Existing ContentMood rows are preserved.
DROP INDEX "ContentMood_contentId_emotion_key";

ALTER TABLE "ContentMood"
DROP CONSTRAINT "ContentMood_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "ContentMood_pkey"
PRIMARY KEY ("contentId", "emotion");

-- Existing ContentState rows are preserved.
DROP INDEX "ContentState_contentId_state_key";

ALTER TABLE "ContentState"
DROP CONSTRAINT "ContentState_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "ContentState_pkey"
PRIMARY KEY ("contentId", "state");

-- MoodCheckIn updatedAt
-- Existing rows receive their creation time.
ALTER TABLE "MoodCheckIn"
ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "MoodCheckIn"
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- Story.type
-- Convert existing string values instead of dropping/recreating the column.
ALTER TABLE "Story"
ALTER COLUMN "type" DROP DEFAULT;

ALTER TABLE "Story"
ALTER COLUMN "type" TYPE "StoryType"
USING (
  CASE
    WHEN "type" = 'AUDIO' THEN 'AUDIO'::"StoryType"
    WHEN "type" = 'VIDEO' THEN 'VIDEO'::"StoryType"
    ELSE 'TEXT'::"StoryType"
  END
);

ALTER TABLE "Story"
ALTER COLUMN "type" SET DEFAULT 'TEXT';

-- Story -> AnonymousSession relation
CREATE INDEX "Story_sessionId_idx"
ON "Story"("sessionId");

ALTER TABLE "Story"
ADD CONSTRAINT "Story_sessionId_fkey"
FOREIGN KEY ("sessionId")
REFERENCES "AnonymousSession"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;