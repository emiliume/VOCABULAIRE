import type { ProgressState, Question } from '../types';
import { themes } from '../data/curriculum';
import { getStreak, getThemeStats } from '../lib/progress';
import { ProgressChart } from '../components/ProgressChart';
import { Badge, PageHeader, ProgressBar, StatCard } from '../components/UI';

export function ProgressPage({ progress, questions }: { progress: ProgressState; questions: Question[] }) {
  const total = progress.attempts.length;
  const correct = progress.attempts.filter((attempt) => attempt.correct).length;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  const mastered = Object.values(progress.lessonStatus).filter((status) => status === 'mastered').length;
  const recentAttempts = [...progress.attempts].reverse().slice(0, 10);

  return (
    <div>
      <PageHeader
        eyebrow="Analyse des acquis"
        title="Progression"
        description="Visualisez la précision par spécialité et repérez les notions qui demandent une nouvelle exposition."
      />
      <div className="stats-grid">
        <StatCard label="Réponses" value={total} detail={`${correct} correctes`} />
        <StatCard label="Précision" value={`${accuracy} %`} detail="Sur l’ensemble des réponses" tone="burgundy" />
        <StatCard label="Série" value={`${getStreak(progress.attempts)} j`} detail="Jours consécutifs" tone="beige" />
        <StatCard label="Leçons maîtrisées" value={mastered} detail="Statut personnel" />
      </div>
      <section className="panel chart-panel">
        <div className="panel-heading"><div><p className="eyebrow">Sept derniers jours</p><h2>Activité et précision</h2></div></div>
        <ProgressChart attempts={progress.attempts} />
      </section>
      <section className="panel">
        <div className="panel-heading"><div><p className="eyebrow">Par spécialité</p><h2>Tableau des acquis</h2></div></div>
        <div className="table-scroll">
          <table className="data-table progress-table">
            <thead><tr><th>Spécialité</th><th>Réponses</th><th>Correctes</th><th>Précision</th><th>Progression</th></tr></thead>
            <tbody>
              {themes.map((theme) => {
                const stats = getThemeStats(progress, theme.id);
                return (
                  <tr key={theme.id}>
                    <td><strong>{theme.title}</strong><small>{theme.subtitle}</small></td>
                    <td>{stats.total}</td>
                    <td>{stats.correct}</td>
                    <td>{stats.accuracy} %</td>
                    <td><ProgressBar value={stats.accuracy} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><p className="eyebrow">Journal</p><h2>Dernières activités</h2></div></div>
        {recentAttempts.length ? (
          <div className="history-list">
            {recentAttempts.map((attempt) => (
              <div className="history-row" key={attempt.id}>
                <Badge tone={attempt.correct ? 'success' : 'danger'}>{attempt.source === 'exam' ? 'Concours' : 'Entraînement'}</Badge>
                <span>{questions.find((question) => question.id === attempt.questionId)?.prompt ?? attempt.questionId}</span>
                <small>{new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(attempt.timestamp)}</small>
              </div>
            ))}
          </div>
        ) : <p className="muted">Aucune activité enregistrée.</p>}
      </section>
    </div>
  );
}
