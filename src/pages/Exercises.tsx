import { useState } from 'react';
import type { Level, ProgressState, Question } from '../types';
import { themes } from '../data/curriculum';
import { filterQuestions, selectExamQuestions } from '../lib/exercises';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Badge, PageHeader } from '../components/UI';

export function Exercises({ questions, progress, initialQuestionIds, onRecordAttempt, onReviseLesson }: {
  questions: Question[];
  progress: ProgressState;
  initialQuestionIds?: string[];
  onRecordAttempt: (question: Question, correct: boolean) => void;
  onReviseLesson: (question: Question) => void;
}) {
  const [session, setSession] = useState<Question[] | null>(() => {
    if (!initialQuestionIds?.length) return null;
    return initialQuestionIds.map((id) => questions.find((question) => question.id === id)).filter((question): question is Question => Boolean(question));
  });
  const [themeId, setThemeId] = useState('');
  const [level, setLevel] = useState<Level | 0>(0);
  const [type, setType] = useState('');
  const [error, setError] = useState('');
  const exerciseTypes = [...new Set(questions.map((question) => question.type))];
  const filtered = filterQuestions(questions, { themeId: themeId || undefined, level: level || undefined, type: type || undefined });

  const start = () => {
    if (!filtered.length) {
      setError('Aucune question ne correspond à ces filtres.');
      return;
    }
    const selected = selectExamQuestions(filtered, {
      themeIds: themeId ? [themeId] : [],
      level: level || undefined,
      count: 10,
      recentIds: progress.recentQuestions,
    });
    setError('');
    setSession(selected);
  };

  if (session) {
    return (
      <ExercisePlayer
        questions={session}
        onRecordAttempt={onRecordAttempt}
        onReviseLesson={onReviseLesson}
        onExit={() => setSession(null)}
      />
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Entraînement ciblé"
        title="Exercices"
        description="Choisissez une notion, un niveau et un format. Les questions récemment rencontrées sont volontairement retardées."
        actions={<Badge tone="accent">{questions.length} questions</Badge>}
      />
      <section className="panel filter-panel">
        <div className="filter-grid">
          <label>
            <span>Spécialité</span>
            <select value={themeId} onChange={(event) => setThemeId(event.target.value)}>
              <option value="">Toutes les spécialités</option>
              {themes.map((theme) => <option key={theme.id} value={theme.id}>{theme.title}</option>)}
            </select>
          </label>
          <label>
            <span>Niveau</span>
            <select value={level} onChange={(event) => setLevel(Number(event.target.value) as Level | 0)}>
              <option value={0}>Tous les niveaux</option>
              {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>Niveau {value}</option>)}
            </select>
          </label>
          <label>
            <span>Format</span>
            <select value={type} onChange={(event) => setType(event.target.value)}>
              <option value="">Tous les formats</option>
              {exerciseTypes.map((exerciseType) => <option key={exerciseType} value={exerciseType}>{exerciseType}</option>)}
            </select>
          </label>
        </div>
        <div className="filter-footer">
          <p>{filtered.length} question(s) disponible(s). Une série contient jusqu’à 10 questions.</p>
          <button className="button button-primary" onClick={start}>Commencer la série</button>
        </div>
        {error && <p className="form-error">{error}</p>}
      </section>
      <div className="info-grid">
        <article className="info-card">
          <span>01</span>
          <h2>Réponse expliquée</h2>
          <p>Chaque validation affiche la règle, la réponse attendue et les raisons des distracteurs.</p>
        </article>
        <article className="info-card">
          <span>02</span>
          <h2>Révision ciblée</h2>
          <p>Le bouton Réviser cette notion renvoie directement à la leçon correspondante.</p>
        </article>
        <article className="info-card">
          <span>03</span>
          <h2>Mémoire des erreurs</h2>
          <p>Les réponses fausses alimentent le carnet d’erreurs et la répétition espacée.</p>
        </article>
      </div>
    </div>
  );
}
