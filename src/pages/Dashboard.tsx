import type { ProgressState, Question } from '../types';
import { lessons, themes } from '../data/curriculum';
import { getStreak, getTodayAttempts, getWeakThemes } from '../lib/progress';
import { ProgressChart } from '../components/ProgressChart';
import { Badge, PageHeader, ProgressBar, StatCard } from '../components/UI';

export function Dashboard({ progress, questions, onNavigate, onOpenLesson, onStartPractice }: {
  progress: ProgressState;
  questions: Question[];
  onNavigate: (page: 'exercises' | 'errors' | 'progress') => void;
  onOpenLesson: (themeId: string, lessonId: string) => void;
  onStartPractice: (questionIds?: string[]) => void;
}) {
  const totalAttempts = progress.attempts.length;
  const correctAttempts = progress.attempts.filter((attempt) => attempt.correct).length;
  const accuracy = totalAttempts ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
  const streak = getStreak(progress.attempts);
  const todayAttempts = getTodayAttempts(progress.attempts);
  const masteredLessons = Object.values(progress.lessonStatus).filter((status) => status === 'mastered').length;
  const lastAttempt = progress.attempts.at(-1);
  const lastQuestion = lastAttempt ? questions.find((question) => question.id === lastAttempt.questionId) : undefined;
  const lastLesson = lastQuestion ? lessons.find((lesson) => lesson.id === lastQuestion.lessonId) : undefined;
  const resumeLesson = lastLesson ?? lessons[0];
  const resumeTheme = themes.find((theme) => theme.id === resumeLesson.themeId);
  const weakThemes = getWeakThemes(progress, themes);
  const recentAttempts = [...progress.attempts].reverse().slice(0, 5);

  return (
    <div>
      <PageHeader
        eyebrow="Tableau de bord"
        title="Reprendre l’analyse de la langue"
        description="Suivez vos acquis, reprenez votre dernière notion et ciblez les points à consolider."
        actions={<button className="button button-primary" onClick={() => onStartPractice()}>Commencer une série</button>}
      />
      <div className="stats-grid">
        <StatCard label="Leçons maîtrisées" value={masteredLessons} detail={`${lessons.length} leçons disponibles`} />
        <StatCard label="Réponses données" value={totalAttempts} detail={`${correctAttempts} correctes`} tone="burgundy" />
        <StatCard label="Précision globale" value={`${accuracy} %`} detail="Toutes séries confondues" tone="beige" />
        <StatCard label="Série en cours" value={`${streak} j`} detail={`${todayAttempts.length} réponse(s) aujourd’hui`} />
      </div>

      <div className="dashboard-grid">
        <section className="panel resume-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Reprendre mon apprentissage</p>
              <h2>{resumeLesson.title}</h2>
            </div>
            <Badge tone="accent">{resumeTheme?.title}</Badge>
          </div>
          <p>{resumeLesson.summary}</p>
          <div className="panel-actions">
            <button className="button button-primary" onClick={() => onOpenLesson(resumeLesson.themeId, resumeLesson.id)}>Ouvrir la leçon</button>
            <button className="button button-secondary" onClick={() => onStartPractice(lastQuestion ? [lastQuestion.id] : undefined)}>Revoir une question</button>
          </div>
        </section>

        <section className="panel goal-panel">
          <p className="eyebrow">Objectif du jour</p>
          <h2>{todayAttempts.length} / {progress.dailyGoal}</h2>
          <p>réponses enregistrées</p>
          <ProgressBar value={progress.dailyGoal ? (todayAttempts.length / progress.dailyGoal) * 100 : 0} />
          <button className="link-button" onClick={() => onNavigate('progress')}>Voir ma progression</button>
        </section>

        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Sept derniers jours</p>
              <h2>Progression</h2>
            </div>
            <Badge>{accuracy} % global</Badge>
          </div>
          <ProgressChart attempts={progress.attempts} />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Points à consolider</p>
              <h2>Chantiers prioritaires</h2>
            </div>
          </div>
          {weakThemes.length ? (
            <div className="weak-list">
              {weakThemes.map((item) => (
                <div className="weak-row" key={item.theme.id}>
                  <div>
                    <strong>{item.theme.title}</strong>
                    <small>{item.total} réponse(s) · {item.correct} correcte(s)</small>
                  </div>
                  <Badge tone={item.accuracy < 60 ? 'danger' : 'accent'}>{item.accuracy} %</Badge>
                  <button className="link-button" onClick={() => onStartPractice(questions.filter((question) => question.themeId === item.theme.id).map((question) => question.id))}>S’exercer</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">Faites une première série pour faire apparaître vos chantiers prioritaires.</p>
          )}
        </section>
      </div>

      <section className="panel history-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Activité récente</p>
            <h2>Dernières réponses</h2>
          </div>
          <button className="link-button" onClick={() => onNavigate('errors')}>Ouvrir le carnet d’erreurs</button>
        </div>
        {recentAttempts.length ? (
          <div className="history-list">
            {recentAttempts.map((attempt) => {
              const question = questions.find((item) => item.id === attempt.questionId);
              return (
                <div className="history-row" key={attempt.id}>
                  <Badge tone={attempt.correct ? 'success' : 'danger'}>{attempt.correct ? 'Correct' : 'À revoir'}</Badge>
                  <span>{question?.prompt ?? attempt.questionId}</span>
                  <small>{new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(attempt.timestamp)}</small>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="muted">Votre historique apparaîtra après votre première réponse.</p>
        )}
      </section>
    </div>
  );
}
