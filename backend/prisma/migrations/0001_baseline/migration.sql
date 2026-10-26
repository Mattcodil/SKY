-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Emotion" AS ENUM ('HAPPY', 'SAD', 'ANXIETY', 'FEAR', 'ANGER', 'LONELINESS', 'STRESS', 'EXHAUSTION', 'SELF_WORTH', 'MOTIVATION', 'RELATIONSHIP', 'GRIEF', 'NEUTRAL', 'POSITIVE');

-- CreateEnum
CREATE TYPE "EmotionalState" AS ENUM ('SADNESS', 'DISAPPOINTMENT', 'HOPELESSNESS', 'EMPTINESS', 'EMOTIONAL_NUMBNESS', 'CRYING', 'GENERAL_WORRY', 'OVERTHINKING', 'RUMINATION', 'FUTURE_WORRY', 'SOCIAL_ANXIETY', 'PERFORMANCE_ANXIETY', 'UNCERTAINTY', 'OVERWHELMED', 'PANIC_LIKE_DISTRESS', 'FEELING_ALONE', 'FEELING_UNUNDERSTOOD', 'SOCIAL_DISCONNECTION', 'MISSING_SOMEONE', 'REJECTION', 'WANTING_CONNECTION', 'IRRITATION', 'FRUSTRATION', 'RESENTMENT', 'BETRAYAL', 'INJUSTICE', 'CONFLICT', 'INTENSE_ANGER', 'IMMEDIATE_FEAR', 'FEAR_OF_FAILURE', 'FEAR_OF_REJECTION', 'FEAR_OF_FUTURE', 'FEAR_OF_LOSS', 'ACADEMIC_STRESS', 'WORK_STRESS', 'FINANCIAL_STRESS', 'FAMILY_STRESS', 'RELATIONSHIP_STRESS', 'TIME_PRESSURE', 'LIFE_CHANGE', 'OVERWHELMED_STRESS', 'PHYSICAL_TIREDNESS', 'MENTAL_TIREDNESS', 'EMOTIONAL_EXHAUSTION', 'BURNOUT', 'LACK_OF_ENERGY', 'SLEEP_DEPRIVATION', 'LOW_SELF_ESTEEM', 'WORTHLESSNESS', 'SHAME', 'GUILT', 'SELF_CRITICISM', 'COMPARISON', 'FAILURE', 'BODY_IMAGE', 'LACK_OF_MOTIVATION', 'PROCRASTINATION', 'DIFFICULTY_STARTING', 'FEELING_STUCK', 'UNCERTAINTY_ABOUT_FUTURE', 'LOSS_OF_INTEREST', 'BREAKUP', 'UNREQUITED_LOVE', 'RELATIONSHIP_UNCERTAINTY', 'LOSS_OF_PERSON', 'LOSS_OF_RELATIONSHIP', 'LOSS_OF_PET', 'MAJOR_LIFE_CHANGE', 'UNKNOWN_LOSS', 'HAPPINESS', 'JOY', 'CALM', 'GRATITUDE', 'HOPE', 'EXCITEMENT', 'CONFIDENCE', 'ACCOMPLISHMENT', 'LOVE', 'CURIOSITY', 'OKAY', 'CONFUSED', 'UNSURE', 'DONT_KNOW');

-- CreateEnum
CREATE TYPE "Context" AS ENUM ('RELATIONSHIP', 'FAMILY', 'FRIENDSHIP', 'WORK', 'STUDY', 'FINANCIAL', 'HEALTH', 'FUTURE', 'SLEEP', 'SOCIAL', 'SELF', 'LIFE_CHANGE', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "SafetyLevel" AS ENUM ('NORMAL', 'ELEVATED', 'CRISIS');

-- CreateEnum
CREATE TYPE "ContentType" AS ENUM ('VIDEO', 'AUDIO', 'MUSIC', 'ACTIVITY', 'TEXT');

-- CreateEnum
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'REVIEW', 'APPROVED', 'PUBLISHED', 'RETIRED');

-- CreateEnum
CREATE TYPE "StoryStatus" AS ENUM ('PENDING_REVIEW', 'APPROVED', 'REJECTED', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "StoryIdentity" AS ENUM ('ANONYMOUS', 'NAMED');

-- CreateTable
CREATE TABLE "AnonymousSession" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3),
    "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnonymousSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MoodCheckIn" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "emotion" "Emotion" NOT NULL,
    "state" "EmotionalState",
    "context" "Context",
    "intensity" INTEGER NOT NULL,
    "message" TEXT,
    "safetyLevel" "SafetyLevel" NOT NULL DEFAULT 'NORMAL',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MoodCheckIn_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Content" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "url" TEXT,
    "type" "ContentType" NOT NULL,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "minSafetyLevel" "SafetyLevel" NOT NULL DEFAULT 'NORMAL',
    "durationSeconds" INTEGER,
    "minIntensity" INTEGER,
    "maxIntensity" INTEGER,
    "reviewNote" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Content_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContentMood" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "emotion" "Emotion" NOT NULL,

    CONSTRAINT "ContentMood_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContentContext" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "context" "Context" NOT NULL,

    CONSTRAINT "ContentContext_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContentState" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "state" "EmotionalState" NOT NULL,

    CONSTRAINT "ContentState_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Story" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT,
    "text" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'TEXT',
    "identity" "StoryIdentity" NOT NULL DEFAULT 'ANONYMOUS',
    "authorName" TEXT,
    "status" "StoryStatus" NOT NULL DEFAULT 'PENDING_REVIEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMP(3),
    "publishedAt" TIMESTAMP(3),

    CONSTRAINT "Story_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AnonymousSession_expiresAt_idx" ON "AnonymousSession"("expiresAt");

-- CreateIndex
CREATE INDEX "MoodCheckIn_sessionId_idx" ON "MoodCheckIn"("sessionId");

-- CreateIndex
CREATE INDEX "MoodCheckIn_createdAt_idx" ON "MoodCheckIn"("createdAt");

-- CreateIndex
CREATE INDEX "MoodCheckIn_emotion_idx" ON "MoodCheckIn"("emotion");

-- CreateIndex
CREATE INDEX "MoodCheckIn_safetyLevel_idx" ON "MoodCheckIn"("safetyLevel");

-- CreateIndex
CREATE INDEX "Content_status_idx" ON "Content"("status");

-- CreateIndex
CREATE INDEX "Content_type_idx" ON "Content"("type");

-- CreateIndex
CREATE INDEX "ContentMood_emotion_idx" ON "ContentMood"("emotion");

-- CreateIndex
CREATE UNIQUE INDEX "ContentMood_contentId_emotion_key" ON "ContentMood"("contentId", "emotion");

-- CreateIndex
CREATE INDEX "ContentContext_context_idx" ON "ContentContext"("context");

-- CreateIndex
CREATE UNIQUE INDEX "ContentContext_contentId_context_key" ON "ContentContext"("contentId", "context");

-- CreateIndex
CREATE INDEX "ContentState_state_idx" ON "ContentState"("state");

-- CreateIndex
CREATE UNIQUE INDEX "ContentState_contentId_state_key" ON "ContentState"("contentId", "state");

-- CreateIndex
CREATE INDEX "Story_status_idx" ON "Story"("status");

-- CreateIndex
CREATE INDEX "Story_createdAt_idx" ON "Story"("createdAt");

-- AddForeignKey
ALTER TABLE "MoodCheckIn" ADD CONSTRAINT "MoodCheckIn_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "AnonymousSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentMood" ADD CONSTRAINT "ContentMood_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentContext" ADD CONSTRAINT "ContentContext_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentState" ADD CONSTRAINT "ContentState_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content"("id") ON DELETE CASCADE ON UPDATE CASCADE;

