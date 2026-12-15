import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'kebapo-concept-reviews-v2';

function readLocalReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function writeLocalReviews(rows) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    return true;
  } catch {
    return false;
  }
}

export default function ReviewsSection() {
  // mode: 'checking' | 'online' | 'local' | 'unconfigured'
  const [mode, setMode] = useState('checking');
  const [reviews, setReviews] = useState([]);
  const [loadError, setLoadError] = useState(false);

  const [name, setName] = useState('');
  const [chosenRating, setChosenRating] = useState(0);
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const firstStarRef = useRef(null);
  const localMemoryRef = useRef([]);

  const loadFromLocal = useCallback(() => {
    const stored = readLocalReviews();
    if (stored.length > 0 || localMemoryRef.current.length === 0) {
      localMemoryRef.current = stored;
    }
    setReviews(
      localMemoryRef.current.filter(
        (r) => Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5
      )
    );
  }, []);

  const refreshReviews = useCallback(async () => {
    setLoadError(false);
    try {
      const res = await fetch('/api/reviews', {
        headers: { Accept: 'application/json' },
      });
      const contentType = res.headers.get('content-type') || '';

      if (!contentType.includes('application/json')) {
        // Local Vite dev server without Vercel serverless runtime
        setMode('local');
        loadFromLocal();
        return;
      }

      const data = await res.json();

      if (res.status === 503 && data?.error === 'STORAGE_NOT_CONFIGURED') {
        setMode('unconfigured');
        loadFromLocal();
        return;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setMode('online');
      const valid = (Array.isArray(data.reviews) ? data.reviews : []).filter(
        (r) => Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5
      );
      setReviews(valid);
    } catch {
      if (mode === 'online') {
        setLoadError(true);
      } else {
        setMode('local');
        loadFromLocal();
      }
    }
  }, [loadFromLocal, mode]);

  useEffect(() => {
    refreshReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isOnline = mode === 'online';

  const validReviews = reviews.filter(
    (r) => Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5
  );
  const total = validReviews.length;
  const avg = total
    ? validReviews.reduce((sum, r) => sum + r.rating, 0) / total
    : 0;
  const roundedAvg = Math.round(avg);

  const handleRemoveLocal = (id) => {
    const next = localMemoryRef.current.filter((item) => item.id !== id);
    localMemoryRef.current = next;
    writeLocalReviews(next);
    setReviews(next);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!chosenRating) {
      setStatusMessage('Bitte wähle zuerst deine Sterne.');
      firstStarRef.current?.focus();
      return;
    }

    const trimmedName = name.trim();
    const trimmedComment = comment.trim();
    if (!trimmedName || trimmedComment.length < 3) {
      setStatusMessage('Bitte gib einen Namen und einen Kommentar ein.');
      return;
    }

    setSubmitting(true);
    setStatusMessage('');

    try {
      if (isOnline) {
        const res = await fetch('/api/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            rating: chosenRating,
            comment: trimmedComment,
          }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const payload = await res.json();
        if (payload?.review) {
          setReviews((prev) => [payload.review, ...prev]);
        } else {
          await refreshReviews();
        }
        setStatusMessage('Danke! Deine Bewertung ist jetzt für alle sichtbar.');
      } else {
        const id =
          globalThis.crypto?.randomUUID?.() ||
          `${Date.now()}-${Math.random()}`;
        const newReview = {
          id,
          name: trimmedName,
          rating: chosenRating,
          comment: trimmedComment,
          created_at: new Date().toISOString(),
        };
        const next = [newReview, ...localMemoryRef.current];
        localMemoryRef.current = next;
        const saved = writeLocalReviews(next);
        setReviews(next);
        setStatusMessage(
          saved
            ? 'Danke! Deine Bewertung wurde lokal gespeichert.'
            : 'Bewertung nur für diese Sitzung gespeichert.'
        );
      }

      setName('');
      setComment('');
      setConsent(false);
      setChosenRating(0);
    } catch {
      setStatusMessage(
        'Die Bewertung konnte nicht gesendet werden. Bitte versuche es erneut.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const modeDescription =
    mode === 'online'
      ? 'Online-Modus: Dein Kommentar ist sofort für alle sichtbar.'
      : mode === 'unconfigured'
        ? 'Lokaler Testmodus (Vercel Storage noch nicht verbunden): Bewertungen werden aktuell nur in diesem Browser gespeichert.'
        : 'Lokaler Testmodus: Bewertungen werden nur in diesem Browser gespeichert und nicht mit anderen Geräten geteilt.';

  return (
    <section className="reviews-section" id="bewertungen">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">04 / Eure Meinung</div>
            <h2>Was sagt ihr?</h2>
          </div>
          <p>
            Bewerte unser fiktives KEBAPO-Konzept. Eure Ideen und Meinungen sind
            willkommen.
          </p>
        </div>

        <div className="review-layout">
          <div className="review-feed">
            <div className="review-summary">
              <div>
                <div className="rating-number" id="rating-average">
                  {total ? avg.toFixed(1) : '–'}
                </div>
                <div className="rating-stars" id="rating-display">
                  {'★'.repeat(roundedAvg) + '☆'.repeat(5 - roundedAvg)}
                </div>
                <p id="rating-count">
                  {total
                    ? `${total} ${total === 1 ? 'Bewertung' : 'Bewertungen'}`
                    : 'Noch keine Bewertungen'}
                </p>
              </div>

              <div className="review-bars" id="review-bars">
                {[5, 4, 3, 2, 1].map((starValue) => {
                  const count = validReviews.filter(
                    (r) => r.rating === starValue
                  ).length;
                  const widthPercent = total ? (count / total) * 100 : 0;
                  return (
                    <div className="bar-row" key={starValue}>
                      <span>{starValue} ★</span>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                      <span>{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="review-list-heading">
              <h3>Community-Bewertungen</h3>
              <button
                className="textlink"
                id="reload-reviews"
                type="button"
                onClick={refreshReviews}
              >
                Aktualisieren ↻
              </button>
            </div>

            <div aria-live="polite" id="reviews-list">
              {loadError ? (
                <div className="empty-reviews">
                  Bewertungen konnten nicht geladen werden. Bitte versuche es
                  erneut.
                </div>
              ) : total === 0 ? (
                <div className="empty-reviews">
                  Noch keine Bewertungen. Schreib die erste Meinung zum
                  KEBAPO-Konzept!
                </div>
              ) : (
                validReviews.map((review) => {
                  const dateObj = new Date(review.created_at);
                  const dateLabel = Number.isNaN(dateObj.getTime())
                    ? ''
                    : dateObj.toLocaleDateString('de-CH');

                  return (
                    <article className="review-card" key={review.id}>
                      <div className="card-head">
                        <strong>{review.name}</strong>
                        <span className="card-stars">
                          {'★'.repeat(review.rating) +
                            '☆'.repeat(5 - review.rating)}
                        </span>
                      </div>
                      <div className="review-meta">
                        <small>{dateLabel}</small>
                        {!isOnline && (
                          <button
                            className="textlink remove-review"
                            type="button"
                            onClick={() => handleRemoveLocal(review.id)}
                          >
                            Löschen
                          </button>
                        )}
                      </div>
                      <p>{review.comment}</p>
                    </article>
                  );
                })
              )}
            </div>
          </div>

          <form className="review-form" id="review-form" onSubmit={handleSubmit}>
            <h3>Bewertung schreiben</h3>
            <p className="mode-info" id="review-mode">
              {modeDescription}
            </p>

            <label htmlFor="review-name">Name oder Spitzname</label>
            <input
              autoComplete="nickname"
              id="review-name"
              maxLength={40}
              placeholder="Dein Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <fieldset>
              <legend>Deine Bewertung</legend>
              <div
                aria-label="Sterne auswählen"
                className="star-pick"
                id="star-pick"
                role="group"
              >
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    ref={starValue === 1 ? firstStarRef : undefined}
                    aria-label={`${starValue} von 5 Sternen`}
                    aria-pressed={chosenRating === starValue}
                    className={`star${starValue <= chosenRating ? ' selected' : ''}`}
                    type="button"
                    onClick={() => setChosenRating(starValue)}
                  >
                    ★
                  </button>
                ))}
              </div>
              <span className="section-note" id="rating-hint">
                {chosenRating
                  ? `${chosenRating} von 5 Sternen`
                  : 'Wähle 1 bis 5 Sterne.'}
              </span>
            </fieldset>

            <label htmlFor="review-comment">Dein Kommentar</label>
            <textarea
              id="review-comment"
              maxLength={800}
              minLength={3}
              placeholder="Was gefällt dir am KEBAPO-Konzept?"
              required
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <label className="check">
              <input
                checked={consent}
                id="review-consent"
                required
                type="checkbox"
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                Mein Kommentar darf im Bewertungsbereich angezeigt werden. Keine
                privaten Angaben zu anderen Personen.
              </span>
            </label>

            <button
              className="btn"
              disabled={submitting}
              id="submit-review"
              type="submit"
            >
              Bewertung absenden <span aria-hidden="true">↗</span>
            </button>

            <p aria-live="polite" id="review-status" role="status">
              {statusMessage}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
