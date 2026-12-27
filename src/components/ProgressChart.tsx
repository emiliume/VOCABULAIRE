import type { Attempt } from '../types';
import { getDateKey } from '../lib/progress';

export function ProgressChart({ attempts }: { attempts: Attempt[] }) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() - (6 - index));
    const key = getDateKey(date.getTime());
    const dayAttempts = attempts.filter((attempt) => getDateKey(attempt.timestamp) === key);
    const correct = dayAttempts.filter((attempt) => attempt.correct).length;
    return {
      key,
      label: new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: 'UTC' }).format(date),
      accuracy: dayAttempts.length ? Math.round((correct / dayAttempts.length) * 100) : 0,
      total: dayAttempts.length,
    };
  });

  return (
    <div className="chart" aria-label="Précision des réponses sur sept jours">
      {days.map((day) => (
        <div className="chart-column" key={day.key} title={`${day.label} : ${day.accuracy} % · ${day.total} réponse(s)`}>
          <span className="chart-value">{day.total ? `${day.accuracy}%` : '—'}</span>
          <div className="chart-bar-track">
            <span className="chart-bar" style={{ height: `${day.total ? Math.max(day.accuracy, 5) : 3}%` }} />
          </div>
          <small>{day.label}</small>
        </div>
      ))}
    </div>
  );
}
