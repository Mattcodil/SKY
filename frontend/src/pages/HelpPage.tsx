import Shell from "../components/Shell";
import HelpLines from "../components/HelpLines";
import type { NavPage } from "../components/Shell";

type Props = { onNavigate: (page: NavPage) => void };

export default function HelpPage({ onNavigate }: Props) {
  return (
    <Shell page="help" mood="EVENING" onNavigate={onNavigate}>
      <h1>الان کمک لازم داری؟</h1>

      <p className="note">
        اگر به فکر آسیب زدن به خودت هستی یا احساس می‌کنی امن نیستی،
        تنها نمان. همین حالا با یکی از این شماره‌ها تماس بگیر یا به
        یک نفر نزدیک بگو کنارت باشد.
      </p>

      <HelpLines />

      <p className="muted">
        این برنامه جایگزین درمان یا اورژانس نیست.
      </p>

      <button
        type="button"
        className="btn-secondary"
        onClick={() => onNavigate("home")}
      >
        برگشت به خانه
      </button>
    </Shell>
  );
}
