/**
 * Iranian help lines. Bundled with the app so they show up offline too.
 * Re-check the numbers before every public release.
 */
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

export default function HelpLines() {
  return (
    <ul className="rows">
      {lines.map((l) => (
        <li key={l.num}>
          <a className="row" href={`tel:${l.num}`}>
            <span className="row-icon tone-sun help-num">{l.num}</span>
            <span className="row-text">
              <strong>{l.title}</strong>
              <small>{l.hint}</small>
            </span>
            <span className="help-call">تماس</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
