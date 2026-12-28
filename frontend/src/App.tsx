import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import "./App.css";
import SafetyChatPage from "./pages/SafetyChatPage";
import HistoryPage from "./pages/HistoryPage";
import HelpPage from "./pages/HelpPage";
import AboutPage from "./pages/AboutPage";
import FeedbackButtons from "./components/FeedbackButtons";
import Shell from "./components/Shell";
import HelpLines from "./components/HelpLines";
import {
  ChatIcon,
  CheckIcon,
  ChevronIcon,
  ContentTypeIcon,
  ExternalIcon,
  LockIcon,
  PenIcon,
  StoriesIcon,
} from "./components/Icons";
import {
  fa,
  formatDuration,
  labelForContentType,
} from "./labels";
import { greetingForNow, moodForEmotion } from "./sky";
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
  | "safety-chat"
  | "history"
  | "help"
  | "about";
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

// Matches what GET /api/stories returns.
type Story = {
  id: string;
  text: string;
  identity: "NAMED" | "ANONYMOUS";
  authorName: string | null;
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

function NavRow({
  icon,
  tone,
  title,
  hint,
  onClick,
}: {
  icon: ReactNode;
  tone: "sun" | "sky" | "mint";
  title: string;
  hint: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className="row" onClick={onClick}>
      <span className={`row-icon tone-${tone}`}>{icon}</span>

      <span className="row-text">
        <strong>{title}</strong>
        <small>{hint}</small>
      </span>

      <ChevronIcon size={20} />
    </button>
  );
}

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
  const [shareName, setShareName] = useState("");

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
  // ANONYMOUS SESSION
  // ----------------------------------------

  const createNewSession = async () => {
    const sessionResponse = await fetch(`${API_URL}/session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!sessionResponse.ok) {
      throw new Error("Could not create session");
    }

    const sessionData = await sessionResponse.json();
    storeSessionId(sessionData.sessionId);
    return sessionData.sessionId as string;
  };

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

    if (shareIdentity === "named" && !shareName.trim()) {
      setShareError("اسمی که می‌خوای نمایش داده بشه رو بنویس.");
      return;
    }

    try {
      setShareLoading(true);
      setShareError("");

      // Attach the session so "delete my data" also removes this story.
      const sendStory = (sessionId: string) =>
        fetch(`${API_URL}/stories`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: storyText.trim(),
            identity: shareIdentity,
            authorName:
              shareIdentity === "named" ? shareName.trim() : null,
            sessionId,
          }),
        });

      let response = await sendStory(
        getStoredSessionId() ?? (await createNewSession())
      );

      if (isSessionGone(response.status)) {
        clearStoredSessionId();
        response = await sendStory(await createNewSession());
      }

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
    setShareName("");
    setPage("home");
  };

  // ----------------------------------------
  // NAVIGATION
  // ----------------------------------------

  const goTo = (next: Page) => {
    if (next === "checkin") {
      resetCheckIn();
      return;
    }

    setPage(next);
  };

  // ----------------------------------------
  // SAFETY CHAT
  // ----------------------------------------

  if (page === "safety-chat") {
    return <SafetyChatPage onNavigate={goTo} />;
  }

  if (page === "history") return <HistoryPage onNavigate={goTo} />;
  if (page === "help") return <HelpPage onNavigate={goTo} />;
  if (page === "about") return <AboutPage onNavigate={goTo} />;

  // ----------------------------------------
  // HOME
  // ----------------------------------------

  if (page === "home") {
    return (
      <Shell page="home" compact={false} onNavigate={goTo}>
        <h1>{greetingForNow()}! حالت چطوره؟</h1>

        <p className="lead">
          لازم نیست جواب کاملی داشته باشی. هر وقت آماده بودی،
          فقط بگو چه حسی داری.
        </p>

        <button
          type="button"
          className="btn-primary"
          onClick={() => goTo("checkin")}
        >
          حالِ امروزم رو بگم
        </button>

        <ul className="rows">
          <li>
            <NavRow
              icon={<StoriesIcon />}
              tone="sky"
              title="تجربه‌های آدم‌ها"
              hint="داستان‌ها و صداهایی از زندگی واقعی"
              onClick={() => goTo("stories")}
            />
          </li>

          <li>
            <NavRow
              icon={<PenIcon />}
              tone="sun"
              title="حرفی که می‌خوام بگم"
              hint="تجربه‌ات رو با دیگران به اشتراک بذار"
              onClick={() => goTo("share")}
            />
          </li>

          <li>
            <NavRow
              icon={<ChatIcon />}
              tone="mint"
              title="گفت‌وگوی ایمن"
              hint="اگر نیاز داری چیزی رو جدی‌تر بررسی کنیم"
              onClick={() => goTo("safety-chat")}
            />
          </li>
        </ul>

        <button
          type="button"
          className="privacy privacy-link"
          onClick={() => goTo("about")}
        >
          <LockIcon size={16} />
          انتخاب با توست؛ چیزی بدون اجازه‌ات منتشر نمی‌شود.
        </button>
      </Shell>
    );
  }

  // ----------------------------------------
  // STORIES
  // ----------------------------------------

  if (page === "stories") {
    return (
      <Shell page="stories" onNavigate={goTo}>
        <h1>تجربه‌های آدم‌ها</h1>

        <p className="lead">
          حرف‌هایی از آدم‌هایی که روزهای سختی را زندگی کرده‌اند،
          عبور کرده‌اند یا هنوز درگیرشان هستند.
        </p>

        {storiesLoading && (
          <p className="muted">داریم تجربه‌ها رو می‌خونیم...</p>
        )}

        {storiesError && (
          <p className="error" role="alert">
            {storiesError}
          </p>
        )}

        {!storiesLoading && !storiesError && (
          <>
            {stories.length === 0 ? (
              <p className="muted">
                هنوز تجربه‌ای برای نمایش وجود نداره.
              </p>
            ) : (
              <ul className="story-list">
                {stories.map((story) => (
                  <li className="story" key={story.id}>
                    <p className="story-meta">
                      <strong>
                        {(story.identity === "NAMED" &&
                          story.authorName) ||
                          "ناشناس"}
                      </strong>
                    </p>

                    <p className="story-text">{story.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        <button
          type="button"
          className="btn-secondary"
          onClick={() => goTo("share")}
        >
          <PenIcon size={18} />
          تجربه‌ی خودت رو بنویس
        </button>
      </Shell>
    );
  }

  // ----------------------------------------
  // CHECK-IN RESPONSE
  // ----------------------------------------

  if (page === "checkin" && response) {
    const isCrisis = response.safety.level === "CRISIS";

    return (
      <Shell
        page="checkin"
        mood={moodForEmotion(response.checkIn.emotion)}
        onNavigate={goTo}
      >
        <h1>ممنون که گفتی.</h1>

        <p className="lead">این‌ها می‌تونه کمکت کنه.</p>

        <p
          className={`note ${isCrisis ? "note-crisis" : ""}`}
          role={isCrisis ? "alert" : undefined}
        >
          {response.safety.message}
        </p>

        {isCrisis && <HelpLines />}

        {response.safety.actions.length > 0 && (
          <section className="block">
            <h2>قدم‌های کوچک</h2>

            <ul className="steps">
              {response.safety.actions.map((action, index) => (
                <li key={`${action}-${index}`}>{action}</li>
              ))}
            </ul>
          </section>
        )}

        {response.content.length > 0 && (
          <section className="block">
            <h2>شاید این کمکت کنه</h2>

            <ul className="media-list">
              {response.content.map((content) => {
                const duration = formatDuration(
                  content.durationSeconds
                );

                return (
                  <li className="media" key={content.id}>
                    <span className="media-icon">
                      <ContentTypeIcon
                        type={content.type}
                        size={22}
                      />
                    </span>

                    <div className="media-body">
                      <p className="media-meta">
                        <span>
                          {labelForContentType(content.type)}
                        </span>
                        {duration && <span>{duration}</span>}
                      </p>

                      <h3>{content.title}</h3>

                      {content.description && (
                        <p className="media-desc">
                          {content.description}
                        </p>
                      )}

                      <div className="media-actions">
                        {content.url && (
                          <a
                            className="media-link"
                            href={content.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            باز کردن
                            <ExternalIcon size={16} />
                          </a>
                        )}

                        <FeedbackButtons contentId={content.id} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <button
          type="button"
          className="btn-secondary"
          onClick={resetCheckIn}
        >
          دوباره بگم چه حسی دارم
        </button>
      </Shell>
    );
  }

  // ----------------------------------------
  // SHARE PAGE
  // ----------------------------------------

  if (page === "share") {
    if (shareSubmitted) {
      return (
        <Shell
          page="share"
          mood="HAPPY"
          onNavigate={(next) => {
            resetShare();
            goTo(next);
          }}
        >
          <span className="success-mark">
            <CheckIcon size={26} />
          </span>

          <h1>حرفت رسید.</h1>

          <p className="lead">
            ممنون که تجربه‌ات رو با ما در میون گذاشتی. قبل از
            انتشار، Sky اون رو بررسی می‌کنه. اگر تأیید بشه،
            می‌تونه به دست کسی برسه که شاید دقیقاً به شنیدنش نیاز
            داره.
          </p>

          <p className="note">
            {shareIdentity === "anonymous"
              ? "به صورت ناشناس منتشر می‌شه."
              : "با نام خودت منتشر می‌شه."}
          </p>

          <button
            type="button"
            className="btn-primary"
            onClick={resetShare}
          >
            برگشت به خانه
          </button>
        </Shell>
      );
    }

    return (
      <Shell page="share" onNavigate={goTo}>
        <h1>حرفی که می‌خوای بگی.</h1>

        <p className="lead">
          شاید چیزی رو پشت سر گذاشتی، شاید هنوز داری باهاش زندگی
          می‌کنی. اگر دوست داشتی، با آدم‌های دیگه به اشتراک بذارش.
        </p>

        <section className="block">
          <label className="label" htmlFor="story-text">
            حرفت رو اینجا بنویس
          </label>

          <textarea
            id="story-text"
            className="field"
            value={storyText}
            onChange={(event) => setStoryText(event.target.value)}
            placeholder="هر چیزی که دوست داری تعریف کنی..."
            rows={8}
          />

          <p className="hint">
            ضبط صدا به‌زودی اضافه می‌شه.
          </p>
        </section>

        <fieldset className="block choices">
          <legend className="label">چطور منتشر بشه؟</legend>

          <button
            type="button"
            role="radio"
            aria-checked={shareIdentity === "anonymous"}
            className={`choice ${
              shareIdentity === "anonymous" ? "selected" : ""
            }`}
            onClick={() => setShareIdentity("anonymous")}
          >
            <span className="choice-dot" />
            <span>
              <strong>ناشناس</strong>
              <small>اسم من نمایش داده نشه</small>
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={shareIdentity === "named"}
            className={`choice ${
              shareIdentity === "named" ? "selected" : ""
            }`}
            onClick={() => setShareIdentity("named")}
          >
            <span className="choice-dot" />
            <span>
              <strong>با اسم خودم</strong>
              <small>دوست دارم اسمم کنار تجربه‌ام باشه</small>
            </span>
          </button>
        </fieldset>

        {shareIdentity === "named" && (
          <section className="block">
            <label className="label" htmlFor="story-name">
              اسمی که نمایش داده بشه
            </label>

            <input
              id="story-name"
              className="field"
              type="text"
              maxLength={40}
              value={shareName}
              onChange={(event) => setShareName(event.target.value)}
            />
          </section>
        )}

        <p className="privacy">
          <LockIcon size={16} />
          قبل از انتشار، Sky تجربه‌ات رو بررسی می‌کنه؛ بدون تأیید
          منتشر نمی‌شه.
        </p>

        {shareError && (
          <p className="error" role="alert">
            {shareError}
          </p>
        )}

        <button
          type="button"
          className="btn-primary"
          disabled={!storyText.trim() || shareLoading}
          onClick={handleShareSubmit}
        >
          {shareLoading ? "در حال ارسال..." : "ارسال برای بررسی"}
        </button>
      </Shell>
    );
  }

  // ----------------------------------------
  // CHECK-IN FORM
  // ----------------------------------------

  return (
    <Shell
      page="checkin"
      mood={moodForEmotion(emotion)}
      onNavigate={goTo}
    >
      <h1>الان چه حسی داری؟</h1>

      <p className="lead">لازم نیست جواب کاملی داشته باشی.</p>

      <div className="chips" role="group" aria-label="حس الان">
        {emotions.map((item) => {
          const isSelected = emotion === item.id;

          return (
            <button
              key={item.id}
              type="button"
              className={`chip ${isSelected ? "selected" : ""}`}
              aria-pressed={isSelected}
              onClick={() => setEmotion(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {emotion && (
        <section className="block">
          <h2 id="intensity-label">شدتش چقدره؟</h2>

          <div
            className="scale"
            role="radiogroup"
            aria-labelledby="intensity-label"
          >
            {[1, 2, 3, 4, 5].map((step) => (
              <button
                key={step}
                type="button"
                role="radio"
                aria-checked={intensity === step}
                className={`scale-step ${
                  intensity === step ? "selected" : ""
                }`}
                onClick={() => setIntensity(step)}
              >
                {fa(step)}
              </button>
            ))}
          </div>

          <div className="scale-labels">
            <span>کم</span>
            <span>خیلی زیاد</span>
          </div>
        </section>
      )}

      <section className="block">
        <label className="label" htmlFor="checkin-message">
          اگر دوست داری، بگو چی شده
          <span className="optional">اختیاری</span>
        </label>

        <textarea
          id="checkin-message"
          className="field"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="اینجا می‌تونی هر چیزی که توی ذهنت هست بنویسی..."
          rows={4}
        />
      </section>

      <button
        type="button"
        className="btn-primary"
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
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <p className="privacy">
        <LockIcon size={16} />
        چیزی بدون اجازه‌ات منتشر نمی‌شه.
      </p>
    </Shell>
  );
}

export default App;
