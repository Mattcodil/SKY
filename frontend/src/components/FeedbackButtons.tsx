import { useState } from "react";
import { sendContentFeedback } from "../api/skyApi";
import { getStoredSessionId } from "../api/session";
import { ThumbDownIcon, ThumbUpIcon } from "./Icons";

type Props = {
  contentId: string;
};

type Status = "idle" | "sending" | "sent" | "error";

export default function FeedbackButtons({ contentId }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  const send = async (helpful: boolean) => {
    const sessionId = getStoredSessionId();

    if (!sessionId) {
      setStatus("error");
      return;
    }

    try {
      setStatus("sending");
      await sendContentFeedback(contentId, sessionId, helpful);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return <p className="feedback-thanks">ممنون که گفتی</p>;
  }

  return (
    <div
      className="feedback"
      role="group"
      aria-label="این کمکت کرد؟"
    >
      <span className="feedback-ask">کمکت کرد؟</span>

      <button
        type="button"
        className="icon-btn"
        aria-label="آره، کمک کرد"
        disabled={status === "sending"}
        onClick={() => send(true)}
      >
        <ThumbUpIcon size={18} />
      </button>

      <button
        type="button"
        className="icon-btn"
        aria-label="نه، کمک نکرد"
        disabled={status === "sending"}
        onClick={() => send(false)}
      >
        <ThumbDownIcon size={18} />
      </button>

      {status === "error" && (
        <span className="feedback-error" role="alert">
          ارسال نشد
        </span>
      )}
    </div>
  );
}
