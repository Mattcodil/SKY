import type { CheckInResponse } from "../api/skyApi";

interface ResponsePageProps {
  response: CheckInResponse;
  onRestart: () => void;
}

function ResponsePage({
  response,
  onRestart,
}: ResponsePageProps) {
  return (
    <main className="response-page">
      <section className="response-card">

        <div className="response-icon">
          ☁️
        </div>

        <p className="eyebrow">
          Sky
        </p>

        <h1>
          ممنون که گفتی
        </h1>

        <p className="response-intro">
          بر اساس چیزی که گفتی، این می‌تونه
          برات مناسب باشه.
        </p>

        <div className="safety-box">
          <span className="safety-label">
            وضعیت
          </span>

          <strong>
            {response.safety.level}
          </strong>

          <p>
            {response.safety.message}
          </p>
        </div>

        {response.safety.actions.length > 0 && (
          <div className="actions-section">
            <h2>
              پیشنهاد Sky
            </h2>

            <div className="actions-list">
              {response.safety.actions.map(
                (action, index) => (
                  <div
                    className="action-item"
                    key={index}
                  >
                    <span>
                      {index + 1}
                    </span>

                    <p>
                      {action}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {response.content.length > 0 && (
          <div className="content-section">
            <h2>
              شاید این بهت کمک کنه
            </h2>

            {response.content.map((content) => (
              <article
                className="content-card"
                key={content.id}
              >
                <div className="content-type">
                  {content.type}
                </div>

                <h3>
                  {content.title}
                </h3>

                {content.description && (
                  <p>
                    {content.description}
                  </p>
                )}

                {content.url && (
                  <a
                    href={content.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    مشاهده محتوا
                  </a>
                )}
              </article>
            ))}
          </div>
        )}

        <button
          type="button"
          className="continue-button"
          onClick={onRestart}
        >
          دوباره Check-in کن
        </button>

      </section>
    </main>
  );
}

export default ResponsePage;