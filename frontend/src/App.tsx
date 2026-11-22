import { useEffect, useState } from "react";
import "./App.css";
import SafetyChatPage from "./pages/SafetyChatPage";
import FeedbackButtons from "./components/FeedbackButtons";
import {
  labelForContentType,
  labelForSafetyLevel,
} from "./labels";
import {
  getStoredSessionId,
  storeSessionId,
  clearStoredSessionId,
  isSessionGone,
} from "./api/session";

type Page =
  | "home"
  | "checkin"
  | "stories"
  | "share"
  | "safety-chat";
type Emotion =
  | "HAPPY"
  | "SAD"
  | "ANXIETY"
  | "FEAR"
  | "ANGER"
  | "LONELINESS"
  | "STRESS"
  | "EXHAUSTION"
  | "SELF_WORTH"
  | "MOTIVATION"
  | "RELATIONSHIP"
  | "GRIEF"
  | "NEUTRAL";

type CheckInResponse = {
  status: string;
  checkIn: {
    id: string;
    emotion: Emotion;
    state: string | null;
    context: string | null;
    intensity: number;
    message: string | null;
    safetyLevel: "NORMAL" | "ELEVATED" | "CRISIS";
    createdAt: string;
  };
  safety: {
    level: "NORMAL" | "ELEVATED" | "CRISIS";
    message: string;
    requiresImmediateSupport: boolean;
    actions: string[];
  };
  content: {
    id: string;
    title: string;
    description: string | null;
    url: string | null;
    type: string;
    status: string;
    durationSeconds: number | null;
  }[];
};

type Story = {
  id: string;
  type: string;
  title: string;
  description: string;
  author: string;
  duration: string | null;
  status?: string;
};

const API_URL: string =
  import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

const emotions: {
  id: Emotion;
  emoji: string;
  label: string;
}[] = [
  { id: "HAPPY", emoji: "😊", label: "خوبم" },
  { id: "SAD", emoji: "😔", label: "غمگینم" },
  { id: "ANXIETY", emoji: "😰", label: "مضطربم" },
  { id: "STRESS", emoji: "😣", label: "تحت فشارم" },
  { id: "ANGER", emoji: "😡", label: "عصبانی‌ام" },
  { id: "LONELINESS", emoji: "🥺", label: "تنها هستم" },
  { id: "EXHAUSTION", emoji: "😩", label: "خسته‌ام" },
  { id: "NEUTRAL", emoji: "😐", label: "مطمئن نیستم" },
];

function App() {
  // ----------------------------------------
  // GENERAL STATE
  // ----------------------------------------

  const [page, setPage] = useState<Page>("home");

  // ----------------------------------------
  // CHECK-IN STATE
  // ----------------------------------------

  const [emotion, setEmotion] = useState<Emotion | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [response, setResponse] =
    useState<CheckInResponse | null>(null);

  // ----------------------------------------
  // STORIES STATE
  // ----------------------------------------

  const [stories, setStories] = useState<Story[]>([]);
  const [storiesLoading, setStoriesLoading] = useState(false);
  const [storiesError, setStoriesError] = useState("");

  // ----------------------------------------
  // SHARE STATE
  // ----------------------------------------

  const [storyText, setStoryText] = useState("");
  const [shareLoading, setShareLoading] = useState(false);
  const [shareError, setShareError] = useState("");
  const [shareSubmitted, setShareSubmitted] = useState(false);

  const [shareIdentity, setShareIdentity] = useState<
    "anonymous" | "named"
  >("anonymous");

  const selectedEmotion = emotions.find(
    (item) => item.id === emotion
  );

  // ----------------------------------------
  // LOAD STORIES
  // ----------------------------------------

  const loadStories = async () => {
    try {
      setStoriesLoading(true);
      setStoriesError("");

      const response = await fetch(`${API_URL}/stories`);

      if (!response.ok) {
        throw new Error("Failed to load stories");
      }

      const data = await response.json();

      setStories(data.stories || []);
    } catch (error) {
      console.error("Stories error:", error);

      setStoriesError(
        "نتونستیم تجربه‌ها رو دریافت کنیم. دوباره امتحان کن."
      );
    } finally {
      setStoriesLoading(false);
    }
  };

  useEffect(() => {
    loadStories();
  }, []);

  // ----------------------------------------
  // CHECK-IN
  // ----------------------------------------

  const handleCheckIn = async () => {
    if (!emotion) return;

    try {
      setLoading(true);
      setError("");

      // 1 + 2. Reuse the device's session; create a new one only if
      // none is stored or the stored one expired / was removed.
      const sendCheckIn = (sessionId: string) =>
        fetch(`${API_URL}/check-in`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sessionId,
            emotion,
            intensity,
            message: message.trim() || null,
          }),
        });

      const createNewSession = async () => {
        const sessionResponse = await fetch(
          `${API_URL}/session`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!sessionResponse.ok) {
          throw new Error("Could not create session");
        }

        const sessionData = await sessionResponse.json();
        storeSessionId(sessionData.sessionId);
        return sessionData.sessionId as string;
      };

      let sessionId = getStoredSessionId() ?? (await createNewSession());
      let checkInResponse = await sendCheckIn(sessionId);

      if (isSessionGone(checkInResponse.status)) {
        clearStoredSessionId();
        sessionId = await createNewSession();
        checkInResponse = await sendCheckIn(sessionId);
      }

      const checkInData = await checkInResponse.json();

      if (!checkInResponse.ok) {
        throw new Error(
          checkInData.message ||
            "Could not create check-in"
        );
      }

      setResponse(checkInData);
    } catch (error) {
      console.error("Check-in error:", error);

      setError(
        "نتونستیم اطلاعاتت رو ارسال کنیم. دوباره امتحان کن."
      );
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------------------
  // RESET CHECK-IN
  // ----------------------------------------

  const resetCheckIn = () => {
    setResponse(null);
    setError("");
    setEmotion(null);
    setIntensity(3);
    setMessage("");
    setPage("checkin");
  };

  // ----------------------------------------
  // SHARE EXPERIENCE
  // ----------------------------------------

  const handleShareSubmit = async () => {
    if (!storyText.trim()) {
      setShareError("اول تجربه‌ات رو بنویس.");
      return;
    }

    try {
      setShareLoading(true);
      setShareError("");

      const response = await fetch(
        `${API_URL}/stories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: storyText.trim(),
            identity: shareIdentity,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "ارسال تجربه انجام نشد."
        );
      }

      setShareSubmitted(true);

      // پاک کردن متن فرم
      setStoryText("");

      // گرفتن دوباره لیست تجربه‌ها
      await loadStories();
    } catch (error) {
      console.error("Share error:", error);

      setShareError(
        "نتونستیم تجربه‌ات رو ارسال کنیم. دوباره امتحان کن."
      );
    } finally {
      setShareLoading(false);
    }
  };

  // ----------------------------------------
  // RESET SHARE
  // ----------------------------------------

  const resetShare = () => {
    setShareSubmitted(false);
    setStoryText("");
    setShareError("");
    setShareIdentity("anonymous");
    setPage("home");
  };

  // ----------------------------------------
  // HOME
  // ----------------------------------------
if (page === "safety-chat") {
  return <SafetyChatPage />;
}

  if (page === "home") {
    return (
      <main className="app">
        <section className="home-page">
          <div className="sky-mark">
            <div className="sky-symbol">☁</div>
          </div>

          <p className="eyebrow">SKY</p>

          <h1>
            اینجا برای
            <br />
            گفتن، شنیدن و بودن است.
          </h1>

          <p className="welcome-text">
            لازم نیست همیشه جواب داشته باشی.
            <br />
            گاهی فقط گفتنِ چیزی که درونت می‌گذرد، کافی است.
          </p>

          <div className="home-actions">
            <button
              type="button"
              className="home-action primary"
              onClick={() => setPage("checkin")}
            >
              <span className="home-action-icon">☁️</span>

              <span>
                <strong>امروز چطوری؟</strong>
                <small>حست رو با Sky در میون بذار</small>
              </span>

              <span className="home-arrow">←</span>
            </button>

            <button
              type="button"
              className="home-action"
              onClick={() => setPage("stories")}
            >
              <span className="home-action-icon">🎧</span>

              <span>
                <strong>تجربه‌های آدم‌ها</strong>
                <small>
                  داستان‌ها و صداهایی از زندگی واقعی
                </small>
              </span>

              <span className="home-arrow">←</span>
            </button>

            <button
              type="button"
              className="home-action"
              onClick={() => setPage("share")}
            >
              <span className="home-action-icon">✍️</span>

              <span>
                <strong>حرفی که می‌خوام بگم</strong>
                <small>
                  داستان یا تجربه‌ات رو با دیگران به اشتراک بذار
                </small>
              </span>

              <span className="home-arrow">←</span>
            </button>

            <button
              type="button"
              className="home-action"
              onClick={() => setPage("safety-chat")}

            >

              <span className="home-action-icon">🧠</span>

              <span>
                <strong>گفت و گوی ایمن</strong>
                <small>
اگر نیاز داری چیزی رو جدی تر بررسی کنیم 
                </small>
              </span>

              <span className="home-arrow">

              </span>
            </button>
          </div>

          <p className="privacy-note">
            🔒 انتخاب با توست؛ چیزی بدون اجازه‌ات منتشر نمی‌شود.
          </p>
        </section>

        <section className="bottom-note">
          <span>گاهی فقط گفتنش، قدم اول است.</span>
        </section>

        <nav className="bottom-nav">
          <button
            type="button"
            className="bottom-nav-item active"
            onClick={() => setPage("home")}
          >
            <span>⌂</span>
            <small>خانه</small>
          </button>

          <button
            type="button"
            className="bottom-nav-item"
            onClick={() => setPage("stories")}
          >
            <span>🎧</span>
            <small>تجربه‌ها</small>
          </button>

          <button
            type="button"
            className="bottom-nav-item"
            onClick={() => setPage("share")}
          >
            <span>✍️</span>
            <small>گفتن</small>
          </button>

          <button
            type="button"
            className="bottom-nav-item"
            disabled
          >
            <span>♡</span>
            <small>من</small>
          </button>
        </nav>
      </main>
    );
  }

  // ----------------------------------------
  // STORIES
  // ----------------------------------------

  if (page === "stories") {
    return (
      <main className="app">
        <section className="stories-page">
          <button
            type="button"
            className="back-button"
            onClick={() => setPage("home")}
          >
            ← برگشت
          </button>

          <div className="stories-header">
            <div className="sky-mark">
              <div className="sky-symbol">🎧</div>
            </div>

            <p className="eyebrow">SKY STORIES</p>

            <h1>
              تجربه‌های
              <br />
              آدم‌ها
            </h1>

            <p className="welcome-text">
              حرف‌هایی از آدم‌هایی که روزهای سختی را
              <br />
              زندگی کرده‌اند، عبور کرده‌اند یا هنوز درگیرشان هستند.
            </p>
          </div>

          {storiesLoading && (
            <p className="welcome-text">
              داریم تجربه‌ها رو می‌خونیم...
            </p>
          )}

          {storiesError && (
            <p className="error-message">
              {storiesError}
            </p>
          )}

          {!storiesLoading && !storiesError && (
            <div className="stories-list">
              {stories.length === 0 ? (
                <p className="welcome-text">
                  هنوز تجربه‌ای برای نمایش وجود نداره.
                </p>
              ) : (
                stories.map((story) => (
                  <article
                    className="story-card"
                    key={story.id}
                  >
                    <div className="story-top">
                      <span className="story-type">
                        {story.type}
                      </span>

                      {story.duration && (
                        <span className="story-duration">
                          {story.duration}
                        </span>
                      )}
                    </div>

                    <h2>{story.title}</h2>

                    <p>{story.description}</p>

                    <div className="story-bottom">
                      <span>
                        از طرف:{" "}
                        <strong>{story.author}</strong>
                      </span>

                      {story.type !== "EXPERIENCE" && (
                        <button
                          type="button"
                          className="listen-button"
                          onClick={() =>
                            alert(
                              "پخش آزمایشی؛ بعداً فایل صوتی واقعی اینجا قرار می‌گیرد."
                            )
                          }
                        >
                          ▶ گوش دادن
                        </button>
                      )}
                    </div>
                  </article>
                ))
              )}
            </div>
          )}
        </section>

        <section className="bottom-note">
          <span>
            شاید تجربه‌ی یک نفر، چیزی باشد که امروز به آن نیاز داری.
          </span>
        </section>

        <nav className="bottom-nav">
          <button
            type="button"
            className="bottom-nav-item"
            onClick={() => setPage("home")}
          >
            <span>⌂</span>
            <small>خانه</small>
          </button>

          <button
            type="button"
            className="bottom-nav-item active"
            onClick={() => setPage("stories")}
          >
            <span>🎧</span>
            <small>تجربه‌ها</small>
          </button>

          <button
            type="button"
            className="bottom-nav-item"
            onClick={() => setPage("share")}
          >
            <span>✍️</span>
            <small>گفتن</small>
          </button>

          <button
            type="button"
            className="bottom-nav-item"
            disabled
          >
            <span>♡</span>
            <small>من</small>
          </button>
        </nav>
      </main>
    );
  }

  // ----------------------------------------
  // CHECK-IN RESPONSE
  // ----------------------------------------

  if (page === "checkin" && response) {
    return (
      <main className="app">
        <section className="response-page">
          <div className="sky-mark">
            <div className="sky-symbol">☁</div>
          </div>

          <p className="eyebrow">SKY</p>

          <h1>
            ممنون که
            <br />
            گفتی.
          </h1>

          <p className="welcome-text">
            بر اساس چیزی که گفتی،
            <br />
            این‌ها می‌تونه برات مناسب باشه.
          </p>

          <section className="response-card">
            <div className="section-heading">
              <span>وضعیت</span>

              <strong
                className={`safety-level ${response.safety.level.toLowerCase()}`}
              >
                {labelForSafetyLevel(response.safety.level)}
              </strong>
            </div>

            <p className="safety-message">
              {response.safety.message}
            </p>

            {response.safety.actions.length > 0 && (
              <div className="actions-section">
                <h2>پیشنهاد Sky</h2>

                <div className="action-list">
                  {response.safety.actions.map(
                    (action, index) => (
                      <div
                        className="action-item"
                        key={`${action}-${index}`}
                      >
                        <span className="action-number">
                          {index + 1}
                        </span>

                        <span>{action}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {response.content.length > 0 && (
              <div className="content-section">
                <div className="section-heading">
                  <span>شاید این بهت کمک کنه</span>
                </div>

                {response.content.map((content) => (
                  <article
                    className="content-card"
                    key={content.id}
                  >
                    <span className="content-type">
                      {labelForContentType(content.type)}
                    </span>

                    <h2>{content.title}</h2>

                    {content.description && (
                      <p>{content.description}</p>
                    )}

                    {content.url && (
                      <a
                        href={content.url}
                        target="_blank"
                        rel="noreferrer"
                        className="content-link"
                      >
                        مشاهده محتوا
                      </a>
                    )}

                    <FeedbackButtons contentId={content.id} />
                  </article>
                ))}
              </div>
            )}

            <button
              type="button"
              className="continue-button"
              onClick={resetCheckIn}
            >
              دوباره Check-in کن
            </button>
          </section>

          <section className="bottom-note">
            <span>
              گاهی فقط گفتنش، قدم اول است.
            </span>
          </section>
        </section>
      </main>
    );
  }

  // ----------------------------------------
  // SHARE PAGE
  // ----------------------------------------

  if (page === "share") {
    // SUCCESS
    if (shareSubmitted) {
      return (
        <main className="app">
          <section className="share-success-page">
            <div className="sky-mark">
              <div className="sky-symbol">☁</div>
            </div>

            <p className="eyebrow">SKY</p>

            <h1>
              حرفت
              <br />
              رسید.
            </h1>

            <p className="welcome-text">
              ممنون که تجربه‌ات رو با ما در میون گذاشتی.
              <br />
              قبل از انتشار، تجربه‌ات توسط Sky بررسی می‌شه.
            </p>

            <div className="success-card">
              <span className="success-icon">✓</span>

              <h2>تجربه‌ات دریافت شد</h2>

              <p>
                اگر تأیید بشه، می‌تونه به دست کسی برسه
                که شاید دقیقاً به شنیدنش نیاز داشته باشه.
              </p>

              <div className="success-identity">
                {shareIdentity === "anonymous"
                  ? "🌫️ انتشار به صورت ناشناس"
                  : "👤 انتشار با نام خودت"}
              </div>
            </div>

            <button
              type="button"
              className="continue-button"
              onClick={resetShare}
            >
              برگشت به خانه
            </button>
          </section>

          <section className="bottom-note">
            <span>
              شاید چیزی که ازش عبور کردی، به کسی امید بده.
            </span>
          </section>
        </main>
      );
    }

    // SHARE FORM
    return (
      <main className="app">
        <section className="share-page">
          <button
            type="button"
            className="back-button"
            onClick={() => setPage("home")}
          >
            ← برگشت
          </button>

          <div className="sky-mark">
            <div className="sky-symbol">☁</div>
          </div>

          <p className="eyebrow">SKY</p>

          <h1>
            حرفی که
            <br />
            می‌خوای بگی.
          </h1>

          <p className="welcome-text">
            شاید چیزی رو پشت سر گذاشتی،
            <br />
            شاید هنوز داری باهاش زندگی می‌کنی.
            <br />
            اگر دوست داشتی، با آدم‌های دیگه به اشتراک بذارش.
          </p>

          <section className="share-card">
            <div className="section-heading">
              <span>چطور می‌خوای حرف بزنی؟</span>
              <span className="optional">اختیاری</span>
            </div>

            <div className="share-options">
              <button
                type="button"
                className="share-option selected"
              >
                <span className="share-option-icon">
                  ✍️
                </span>

                <span>
                  <strong>نوشتن</strong>
                  <small>
                    تجربه‌ات رو با کلمات خودت تعریف کن
                  </small>
                </span>
              </button>

              <button
                type="button"
                className="share-option"
                disabled
              >
                <span className="share-option-icon">
                  🎙️
                </span>

                <span>
                  <strong>گفتن</strong>
                  <small>
                    تجربه‌ات رو با صدای خودت ضبط کن
                  </small>
                </span>

                <span className="coming-soon">
                  به‌زودی
                </span>
              </button>
            </div>

            <div className="message-section">
              <div className="section-heading">
                <span>حرفت رو اینجا بنویس</span>
              </div>

              <textarea
                value={storyText}
                onChange={(event) =>
                  setStoryText(event.target.value)
                }
                placeholder="هر چیزی که دوست داری تعریف کنی..."
                rows={8}
              />
            </div>

            <div className="privacy-box">
              <span>🔒</span>

              <p>
                قبل از انتشار، تجربه‌ات توسط Sky بررسی می‌شه.
                <br />
                بدون تأیید منتشر نخواهد شد.
              </p>
            </div>

            <div className="publish-choice">
              <div className="section-heading">
                <span>چطور منتشر بشه؟</span>
              </div>

              <button
                type="button"
                className={`identity-option ${
                  shareIdentity === "anonymous"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setShareIdentity("anonymous")
                }
              >
                <span>🌫️</span>

                <span>
                  <strong>ناشناس</strong>
                  <small>
                    اسم من نمایش داده نشه
                  </small>
                </span>
              </button>

              <button
                type="button"
                className={`identity-option ${
                  shareIdentity === "named"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setShareIdentity("named")
                }
              >
                <span>👤</span>

                <span>
                  <strong>با اسم خودم</strong>
                  <small>
                    دوست دارم اسمم کنار تجربه‌ام باشه
                  </small>
                </span>
              </button>
            </div>

            {shareError && (
              <p className="error-message">
                {shareError}
              </p>
            )}

            <button
              type="button"
              className="continue-button"
              disabled={
                !storyText.trim() || shareLoading
              }
              onClick={handleShareSubmit}
            >
              {shareLoading
                ? "در حال ارسال..."
                : "ارسال برای بررسی"}
            </button>
          </section>
        </section>

        <section className="bottom-note">
          <span>
            شاید چیزی که ازش عبور کردی، به کسی امید بده.
          </span>
        </section>
      </main>
    );
  }

  // ----------------------------------------
  // CHECK-IN PAGE
  // ----------------------------------------

  return (
    <main className="app">
      <section className="welcome">
        <div className="sky-mark">
          <div className="sky-symbol">☁</div>
        </div>

        <p className="eyebrow">SKY</p>

        <h1>
          امروز
          <br />
          چطوری؟
        </h1>

        <p className="welcome-text">
          لازم نیست جواب کاملی داشته باشی.
          <br />
          فقط بگو الان چه حسی داری.
        </p>
      </section>

      <section className="checkin-card">
        <div className="section-heading">
          <span>حس الانم</span>
          <span className="optional">اختیاری</span>
        </div>

        <div className="emotion-grid">
          {emotions.map((item) => {
            const isSelected = emotion === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={`emotion-card ${
                  isSelected ? "selected" : ""
                }`}
                onClick={() => setEmotion(item.id)}
                aria-pressed={isSelected}
              >
                <span className="emotion-emoji">
                  {item.emoji}
                </span>

                <span className="emotion-label">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {emotion && (
          <div className="intensity-section">
            <div className="section-heading">
              <span>شدت این حس چقدره؟</span>

              <strong>{intensity} از 5</strong>
            </div>

            <input
              className="intensity-slider"
              type="range"
              min="1"
              max="5"
              value={intensity}
              onChange={(event) =>
                setIntensity(
                  Number(event.target.value)
                )
              }
            />

            <div className="slider-labels">
              <span>کم</span>
              <span>زیاد</span>
            </div>
          </div>
        )}

        <div className="message-section">
          <div className="section-heading">
            <span>
              اگر دوست داری، بگو چی شده
            </span>

            <span className="optional">
              اختیاری
            </span>
          </div>

          <textarea
            value={message}
            onChange={(event) =>
              setMessage(event.target.value)
            }
            placeholder="اینجا می‌تونی هر چیزی که توی ذهنت هست بنویسی..."
            rows={4}
          />
        </div>

        <button
          type="button"
          className="continue-button"
          disabled={!emotion || loading}
          onClick={handleCheckIn}
        >
          {loading
            ? "داریم گوش می‌دیم..."
            : selectedEmotion
              ? `ادامه با حس «${selectedEmotion.label}»`
              : "اول حست رو انتخاب کن"}
        </button>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <p className="privacy-note">
          🔒 چیزی بدون اجازه‌ات منتشر نمی‌شه.
        </p>
      </section>

      <section className="bottom-note">
        <span>
          گاهی فقط گفتنش، قدم اول است.
        </span>
      </section>
    </main>
  );
}

export default App;