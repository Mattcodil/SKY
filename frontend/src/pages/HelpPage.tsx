import Shell from "../components/Shell";
import type { NavPage } from "../components/Shell";

type Props = { onNavigate: (page: NavPage) => void };

const lines = [
  {
    num: "123",
    title: "اورژانس اجتماعی بهزیستی",
    hint: "برای بحران روانی، خشونت و آسیب‌های اجتماعی",
  },
  {
    num: "115",
    title: "اورژانس پزشکی",
    hint: "اگر جانت یا کس دیگری در خطر فوری است",
  },
  {
    num: "1480",
    title: "مشاوره تلفنی بهزیستی",
    hint: "برای صحبت با مشاور؛ ساعت پاسخ‌گویی را هنگام تماس بپرس",
  },
];

export default function HelpPage({ onNavigate }: Props) {
  return (
    <Shell page="help" mood="EVENING" onNavigate={onNavigate}>
      <h1>الان کمک لازم داری؟</h1>

      <p className="note">
        اگر به فکر آسیب زدن به خودت هستی یا احساس می‌کنی امن نیستی،
        تنها نمان. همین حالا با یکی از این شماره‌ها تماس بگیر یا به
        یک نفر نزدیک بگو کنارت باشد.
      </p>

      <ul className="rows">
        {lines.map((l) => (
          <li key={l.num}>
            <a className="row" href={`tel:${l.num}`}>
              <span className="row-icon tone-sun help-num">
                {l.num}
              </span>
              <span className="row-text">
                <strong>{l.title}</strong>
                <small>{l.hint}</small>
              </span>
              <span className="help-call">تماس</span>
            </a>
          </li>
        ))}
      </ul>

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
