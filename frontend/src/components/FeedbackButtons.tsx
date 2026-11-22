import { useState } from "react";
import { sendContentFeedback } from "../api/skyApi";
import { getStoredSessionId } from "../api/session";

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
    return (
      <p className="feedback-thanks">ممنون که گفتی 💙</p>
    );
  }

  return (
    <div className="feedback">
      <span>این کمکت کرد؟</span>

      <button
        type="button"
        disabled={status === "sending"}
        onClick={() => send(true)}
      >
        👍 آره
      </button>

      <button
        type="button"
        disabled={status === "sending"}
        onClick={() => send(false)}
      >
        👎 نه
      </button>

      {status === "error" && (
        <span className="feedback-error">
          ارسال نشد، دوباره امتحان کن.
        </span>
      )}
    </div>
  );
}
