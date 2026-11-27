import { useEffect, useState } from "react";
import Shell from "../components/Shell";
import type { NavPage } from "../components/Shell";
import { fetchHistory } from "../api/history";
import type { HistoryItem } from "../api/history";
import { getStoredSessionId } from "../api/session";
import { fa, labelForEmotion } from "../labels";

type Props = { onNavigate: (page: NavPage) => void };

const dayKey = (d: Date) =>
  `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

const weekdayShort = (d: Date) =>
  d.toLocaleDateString("fa-IR", { weekday: "short" });

const fullDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

export default function HistoryPage({ onNavigate }: Props) {
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const id = getStoredSessionId();

    if (!id) {
      setItems([]);
      return;
    }

    fetchHistory(id)
      .then(setItems)
      .catch((e: { status?: number }) => {
        // an expired or unknown session simply has no history
        if (e.status === 404) setItems([]);
        else setError(true);
      });
  }, []);

  // last 7 days, oldest -> newest, each coloured by that day's latest check-in
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const hit = items?.find(
      (it) => dayKey(new Date(it.createdAt)) === dayKey(d)
    );
    return { d, emotion: hit?.emotion ?? null };
  });

  return (
    <Shell page="history" onNavigate={onNavigate}>
      <h1>مسیر حال تو</h1>

      <p className="lead">
        هر بار که حالت رو می‌گی، یک رنگ به آسمان این هفته اضافه می‌شود.
      </p>

      {error && (
        <p className="note note-crisis" role="alert">
          نتونستم تاریخچه رو بگیرم. اینترنتت رو چک کن و دوباره امتحان کن.
        </p>
      )}

      {items === null && !error && (
        <p className="muted">در حال بارگذاری…</p>
      )}

      {items && (
        <>
          <ol className="week" aria-label="هفت روز اخیر">
            {week.map(({ d, emotion }) => (
              <li key={dayKey(d)} className="week-day">
                <span
                  className={`week-dot ${
                    emotion ? `dot-${emotion}` : "dot-empty"
                  }`}
                  title={emotion ? labelForEmotion(emotion) : "ثبت نشده"}
                />
                <small>{weekdayShort(d)}</small>
              </li>
            ))}
          </ol>

          {items.length === 0 ? (
            <div className="empty">
              <p>هنوز حالی ثبت نکردی.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate("checkin")}
              >
                اولین حالم رو بگم
              </button>
            </div>
          ) : (
            <ul className="rows">
              {items.map((it) => (
                <li key={it.id} className="hist-row">
                  <span
                    className={`week-dot ${`dot-${it.emotion}`}`}
                    aria-hidden="true"
                  />
                  <span className="row-text">
                    <strong>
                      {labelForEmotion(it.emotion)} · شدت {fa(it.intensity)} از {fa(5)}
                    </strong>
                    <small>{fullDate(it.createdAt)}</small>
                    {it.message && (
                      <span className="hist-msg">{it.message}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Shell>
  );
}
