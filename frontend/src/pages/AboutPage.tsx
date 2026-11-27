import { useState } from "react";
import Shell from "../components/Shell";
import type { NavPage } from "../components/Shell";
import { LockIcon, CheckIcon } from "../components/Icons";
import { deleteMyData } from "../api/history";
import {
  clearStoredSessionId,
  getStoredSessionId,
} from "../api/session";

type Props = { onNavigate: (page: NavPage) => void };

export default function AboutPage({ onNavigate }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  const wipe = async () => {
    setBusy(true);
    setError(false);

    try {
      const id = getStoredSessionId();
      if (id) await deleteMyData(id);
      clearStoredSessionId();
      setDone(true);
      setConfirming(false);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell page="about" onNavigate={onNavigate}>
      <h1>درباره Sky و حریم خصوصی</h1>

      <p className="lead">
        Sky جایی است برای گفتن حالت و پیدا کردن چیزی که کمی سبکت کند:
        موسیقی، پادکست، فیلم یا یک تمرین کوتاه.
      </p>

      <ul className="facts">
        <li>
          <LockIcon size={18} />
          حساب کاربری و نام نمی‌خواهیم؛ فقط یک شناسه ناشناس روی همین دستگاه ذخیره می‌شود.
        </li>
        <li>
          <LockIcon size={18} />
          تجربه‌ات فقط وقتی منتشر می‌شود که خودت بفرستی.
        </li>
        <li>
          <LockIcon size={18} />
          Sky روانشناس یا درمان نیست و جای اورژانس را نمی‌گیرد.
        </li>
      </ul>

      <section className="danger-zone">
        <h2>پاک کردن اطلاعات من</h2>
        <p className="muted">
          تاریخچه حال‌ها، بازخوردها و تجربه‌هایی که فرستاده‌ای برای
          همیشه پاک می‌شود و قابل بازگشت نیست.
        </p>

        {done ? (
          <p className="note" role="status">
            <CheckIcon size={16} /> اطلاعاتت پاک شد.
          </p>
        ) : confirming ? (
          <div className="confirm">
            <button
              type="button"
              className="btn-secondary"
              disabled={busy}
              onClick={wipe}
            >
              {busy ? "در حال پاک کردن…" : "بله، همه را پاک کن"}
            </button>
            <button
              type="button"
              className="btn-ghost"
              disabled={busy}
              onClick={() => setConfirming(false)}
            >
              نه، انصراف
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setConfirming(true)}
          >
            پاک کردن اطلاعات من
          </button>
        )}

        {error && (
          <p className="note note-crisis" role="alert">
            پاک نشد. اینترنتت را چک کن و دوباره امتحان کن.
          </p>
        )}
      </section>
    </Shell>
  );
}
