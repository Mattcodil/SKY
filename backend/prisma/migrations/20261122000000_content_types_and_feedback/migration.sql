-- New content types
ALTER TYPE "ContentType" ADD VALUE IF NOT EXISTS 'PODCAST';
ALTER TYPE "ContentType" ADD VALUE IF NOT EXISTS 'MOVIE';
ALTER TYPE "ContentType" ADD VALUE IF NOT EXISTS 'SERIES';

-- Extra content metadata
ALTER TABLE "Content"
ADD COLUMN "platform" TEXT,
ADD COLUMN "language" TEXT NOT NULL DEFAULT 'fa',
ADD COLUMN "imageUrl" TEXT;

CREATE INDEX "Content_language_idx" ON "Content"("language");

-- "Did this help?" feedback (one answer per session per content)
CREATE TABLE "ContentFeedback" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "helpful" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContentFeedback_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ContentFeedback_sessionId_contentId_key" ON "ContentFeedback"("sessionId", "contentId");
CREATE INDEX "ContentFeedback_contentId_idx" ON "ContentFeedback"("contentId");

ALTER TABLE "ContentFeedback" ADD CONSTRAINT "ContentFeedback_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "AnonymousSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ContentFeedback" ADD CONSTRAINT "ContentFeedback_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content"("id") ON DELETE CASCADE ON UPDATE CASCADE;
