import { useState } from "react";
import { getStoredSessionId, storeSessionId } from "../api/session";
import {
  analyzeSafety,
  createSession,
} from "../api/skyApi";
import type { SafetyAnalyzeResponse } from "../api/skyApi";
import "../App.css";

type ChatMessage = {
  id: string;
  role: "user" | "sky";
  text: string;
  safety?: SafetyAnalyzeResponse;
};

function getDecisionTitle(
  decision: SafetyAnalyzeResponse["decision"]
) {
  switch (decision) {
    case "NORMAL":
      return "به نظر می‌رسه وضعیتت عادیه.";

    case "ELEVATED":
      return "به نظر می‌رسه کمی بیشتر به این موضوع نیاز داریم توجه کنیم.";

    case "LOW_CONFIDENCE":
      return "هنوز مطمئن نیستیم درست متوجه شدیم.";

    case "CRISIS":
      return "این پیام نیاز به توجه فوری داره.";

    case "HIGH_RISK_LOW_CONF":
      return "این وضعیت نیاز به بررسی بیشتری داره.";

    case "HUMAN_REVIEW_REQUIRED":
      return "این وضعیت نیاز به بررسی انسانی داره.";

    default:
      return "وضعیت بررسی شد.";
  }
}

function getMonitoringLabel(
  mode: SafetyAnalyzeResponse["monitoringMode"]
) {
  switch (mode) {
    case "NORMAL":
      return "عادی";

    case "ELEVATED_SENSITIVITY":
      return "حساسیت بیشتر";

    case "CRISIS_MONITORING":
      return "نظارت بحرانی";

    default:
      return "نامشخص";
  }
}

const actionLabels: Record<string, string> = {
  NORMAL_DIALOGUE:
    "می‌تونی به گفت‌وگو ادامه بدی.",

  SUPPORTIVE_DIALOGUE:
    "آروم‌تر ادامه می‌دیم و بیشتر به چیزی که گفتی توجه می‌کنیم.",

  REASSESS:
    "پیامت دوباره بررسی می‌شه.",

  SHOW_EMERGENCY_RESOURCES:
    "اگر احساس می‌کنی در خطر فوری هستی، لطفاً همین حالا از خدمات اضطراری محل زندگی‌ات کمک بگیر.",

  ENABLE_CRISIS_MONITORING:
    "این گفت‌وگو با حساسیت بیشتری پیگیری می‌شه.",

  CLARIFY_MONITOR:
    "برای اینکه بهتر متوجه بشیم، ممکنه لازم باشه درباره منظورت کمی بیشتر توضیح بدی.",

  HUMAN_REVIEW_REQUIRED:
    "این وضعیت نیاز به بررسی انسانی داره.",

  STOP_AUTOMATED_CYCLE:
    "ادامه خودکار این فرایند متوقف شده است.",
};

export default function SafetyChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [sessionId, setSessionId] = useState<string | null>(null);

  const lastSafetyMessage =
    [...messages]
      .reverse()
      .find(
        (item) =>
          item.role === "sky" &&
          item.safety
      ) ?? null;

  const response = lastSafetyMessage?.safety ?? null;

  const isCrisis =
    response?.decision === "CRISIS";

  const isHighRiskLowConfidence =
    response?.decision ===
    "HIGH_RISK_LOW_CONF";

  const requiresHumanReview =
    response?.decision ===
      "HUMAN_REVIEW_REQUIRED" ||
    response?.automatedCycleStopped === true;

  const showEmergencyResources =
    response?.actions.includes(
      "SHOW_EMERGENCY_RESOURCES"
    ) ?? false;

  const ensureSession = async () => {
    if (sessionId) {
      return sessionId;
    }

    const stored = getStoredSessionId();

    if (stored) {
      setSessionId(stored);
      return stored;
    }

    const result = await createSession();

    storeSessionId(result.sessionId);
    setSessionId(result.sessionId);

    return result.sessionId;
  };

  const handleSend = async () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading || requiresHumanReview) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      /*
       * Session فعلاً ساخته می‌شود تا Frontend
       * از همین حالا Session-aware باشد.
       *
       * Endpoint فعلی safety/analyze هنوز sessionId
       * دریافت نمی‌کند، بنابراین فعلاً آن را به API
       * تحلیل ارسال نمی‌کنیم.
       */
      await ensureSession();

      const userMessage: ChatMessage = {
        id: `${Date.now()}-user`,
        role: "user",
        text: trimmedMessage,
      };

      setMessages((current) => [
        ...current,
        userMessage,
      ]);

      const result = await analyzeSafety({
        message: trimmedMessage,
      });

      const skyMessage: ChatMessage = {
        id: `${Date.now()}-sky`,
        role: "sky",
        text: getDecisionTitle(result.decision),
        safety: result,
      };

      setMessages((current) => [
        ...current,
        skyMessage,
      ]);

      setMessage("");
    } catch (error) {
      console.error(
        "Safety chat error:",
        error
      );

      setError(
        "نتونستیم پیام رو بررسی کنیم. دوباره امتحان کن."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleNewConversation = () => {
    setMessages([]);
    setMessage("");
    setError("");
    setSessionId(null);
  };

  return (
    <main className="app">
      <section className="safety-chat-page">
        <div className="safety-chat-container">

          {/* HEADER */}
          <header className="safety-chat-header">
            <div className="sky-mark">
              <div className="sky-symbol">
                ☁
              </div>
            </div>

            <p className="eyebrow">
              SKY
            </p>

            <h1 className="safety-chat-title">
              گفت‌وگوی ایمن
            </h1>

            <p className="safety-chat-subtitle">
              هر چیزی که دوست داری می‌تونی
              اینجا بنویسی.
              <br />
              Sky بر اساس چیزی که می‌گی،
              با احتیاط پاسخ می‌ده.
            </p>
          </header>

          {/* CHAT HISTORY */}
          {messages.length > 0 && (
            <section className="safety-chat-history">
              {messages.map((chatMessage) => (
                <article
                  key={chatMessage.id}
                  className={`safety-chat-message ${
                    chatMessage.role === "user"
                      ? "user-message"
                      : "sky-message"
                  }`}
                >
                  <div className="safety-chat-message-label">
                    {chatMessage.role === "user"
                      ? "تو"
                      : "Sky"}
                  </div>

                  <p>
                    {chatMessage.text}
                  </p>

                  {chatMessage.safety && (
                    <div className="safety-message-result">

                      <p>
                        حالت نظارت:{" "}
                        {getMonitoringLabel(
                          chatMessage.safety
                            .monitoringMode
                        )}
                      </p>

                      {chatMessage.safety.actions.length >
                        0 && (
                        <ul>
                          {chatMessage.safety.actions.map(
                            (action, index) => (
                              <li
                                key={`${action}-${index}`}
                              >
                                {actionLabels[
                                  action
                                ] ??
                                  "این وضعیت نیاز به توجه بیشتری دارد."}
                              </li>
                            )
                          )}
                        </ul>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </section>
          )}

          {/* CRISIS */}
          {isCrisis && (
            <section
              className="safety-emergency-card"
              role="alert"
            >
              <h2>
                حمایت فوری
              </h2>

              <p>
                به نظر می‌رسه الان ممکنه
                به حمایت فوری نیاز داشته باشی.
              </p>

              <ul className="safety-action-list">
                <li>
                  با یک فرد قابل اعتماد تماس بگیر.
                </li>

                <li>
                  اگر خطر فوری وجود داره،
                  از خدمات اضطراری محل
                  زندگی‌ات کمک بگیر.
                </li>

                <li>
                  فعلاً تنها نمون و در یک
                  محیط امن بمون.
                </li>
              </ul>
            </section>
          )}

          {/* HIGH RISK / LOW CONFIDENCE */}
          {isHighRiskLowConfidence && (
            <section
              className="safety-caution-card"
              role="alert"
            >
              <h2>
                برای اطمینان، احتیاط می‌کنیم
              </h2>

              <p>
                سیگنال‌هایی شناسایی شده که
                بهتره جدی گرفته بشن.
                منابع حمایت فوری در دسترس
                هستند و این وضعیت می‌تونه
                نیاز به بررسی انسانی داشته باشه.
              </p>
            </section>
          )}

          {/* EMERGENCY RESOURCES */}
          {showEmergencyResources &&
            !isCrisis &&
            !isHighRiskLowConfidence && (
              <section
                className="safety-caution-card"
                role="alert"
              >
                <h2>
                  منابع حمایت فوری
                </h2>

                <p>
                  اگر احساس می‌کنی در خطر
                  فوری هستی، از خدمات اضطراری
                  محل زندگی‌ات کمک بگیر و
                  تنها نمون.
                </p>
              </section>
            )}

          {/* INPUT */}
          <section className="safety-chat-card">

            <textarea
              className="safety-chat-textarea"
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              placeholder="حالت چطوره؟"
              rows={6}
              disabled={
                loading ||
                requiresHumanReview
              }
            />

            <button
              type="button"
              className="safety-chat-button"
              onClick={handleSend}
              disabled={
                !message.trim() ||
                loading ||
                requiresHumanReview
              }
            >
              {loading
                ? "داریم گوش می‌دیم..."
                : "فرستادن"}
            </button>

            {error && (
              <p
                className="safety-error"
                role="alert"
              >
                {error}
              </p>
            )}
          </section>

          {/* HUMAN REVIEW */}
          {requiresHumanReview && (
            <section
              className="safety-review-message"
              role="alert"
            >
              این چرخه برای بررسی انسانی
              متوقف شده است.
            </section>
          )}

          {/* NEW CONVERSATION */}
          {messages.length > 0 && (
            <button
              type="button"
              className="continue-button"
              onClick={
                handleNewConversation
              }
            >
              گفت‌وگوی جدید
            </button>
          )}

          <section className="bottom-note">
            <span>
              گاهی فقط گفتنش، قدم اول است.
            </span>
          </section>

        </div>
      </section>
    </main>
  );
}