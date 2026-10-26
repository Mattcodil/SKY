
import { useState } from "react";
import {
  createCheckIn,
  createSession,
} from "../api/skyApi";
import {
  emotions,
  type EmotionValue,
} from "../types/sky";

interface CheckInPageProps {
  onComplete: (response: unknown) => void;
}

function CheckInPage({ onComplete }: CheckInPageProps) {
  const [emotion, setEmotion] = useState<EmotionValue | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    // جلوگیری از ارسال هم‌زمان درخواست‌ها
    if (loading) return;

    if (!emotion) {
      setError("اول بگو امروز چه حسی داری.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const session = await createSession();

      if (!session?.sessionId) {
        throw new Error("INVALID_SESSION_RESPONSE");
      }

      const response = await createCheckIn({
        sessionId: session.sessionId,
        emotion,
        intensity,
        message: message.trim() || null,
      });

      onComplete(response);
    } catch (err) {
      console.error("Check-in failed:", err);

      if (
        err instanceof TypeError &&
        /fetch|network|failed to fetch/i.test(err.message)
      ) {
        setError(
          "ارتباط با سرور برقرار نشد. اتصال اینترنت و روشن بودن سرور Sky رو بررسی کن."
        );
      } else {
        setError(
          "ثبت حال‌و‌احوال انجام نشد. لطفاً کمی بعد دوباره امتحان کن."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="check-in-page">
      <section className="check-in-card">
        <div className="check-in-header">
          <span className="sky-mark">☁️</span>

          <p className="eyebrow">Sky</p>

          <h1>امروز چه حسی داری؟</h1>

          <p>
            لازم نیست دقیق یا کامل توضیح بدی.
            <br />
            فقط از همین‌جا شروع کنیم.
          </p>
        </div>

        <fieldset
          className="emotion-fieldset"
          disabled={loading}
          style={{
            border: "none",
            padding: 0,
            margin: 0,
            minWidth: 0,
          }}
        >
          <legend className="section-title">
            احساست رو انتخاب کن
          </legend>

          <div className="emotion-grid">
            {emotions.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`emotion-card ${
                  emotion === item.value ? "selected" : ""
                }`}
                aria-pressed={emotion === item.value}
                onClick={() => {
                  setEmotion(item.value);
                  setError("");
                }}
              >
                <span className="emotion-emoji">
                  {item.emoji}
                </span>

                <span className="emotion-label">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="intensity-section">
          <div className="section-title">
            <label htmlFor="intensity">
              شدت این احساس چقدره؟
            </label>

            <strong>{intensity}/5</strong>
          </div>

          <input
            id="intensity"
            type="range"
            min={1}
            max={5}
            value={intensity}
            disabled={loading}
            onChange={(event) =>
              setIntensity(Number(event.target.value))
            }
          />

          <div className="intensity-labels">
            <span>کم</span>
            <span>متوسط</span>
            <span>زیاد</span>
          </div>
        </div>

        <div className="message-section">
          <label htmlFor="message">
            اگر دوست داری، بیشتر برام بگو
          </label>

          <textarea
            id="message"
            value={message}
            disabled={loading}
            onChange={(event) =>
              setMessage(event.target.value)
            }
            placeholder="هر چیزی که توی ذهنت هست..."
            rows={4}
            maxLength={1000}
          />

          <span className="character-count">
            {message.length}/1000
          </span>
        </div>

        {error && (
          <div
            className="error-message"
            role="alert"
            aria-live="assertive"
          >
            {error}
          </div>
        )}

        <button
          type="button"
          className="continue-button"
          disabled={loading}
          aria-busy={loading}
          onClick={handleSubmit}
        >
          {loading ? (
            <>
              <span
                className="loading-spinner"
                aria-hidden="true"
              />
              در حال ثبت حال‌و‌احوال...
            </>
          ) : (
            "ادامه"
          )}
        </button>
      </section>
    </main>
  );
}

export default CheckInPage;
