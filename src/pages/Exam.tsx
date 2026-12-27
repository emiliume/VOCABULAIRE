import { useEffect, useRef, useState } from 'react';
import type { ExerciseResult, Level, ProgressState, Question } from '../types';
import { themes } from '../data/curriculum';
import { gradeQuestion, selectBalancedQuestions, selectExamQuestions } from '../lib/exercises';
import { hsgqgProfile, languageFormats } from '../data/examProfiles';
import { QuestionRenderer, type QuestionResponse } from '../components/QuestionRenderer';
import { Badge, PageHeader } from '../components/UI';

type ExamMode = 'targeted' | 'mixed' | 'simulation';

export function Exam({ questions, progress, onRecordAttempt }: {
  questions: Question[];
  progress: ProgressState;
  onRecordAttempt: (question: Question, correct: boolean) => void;
}) {
  const [mode, setMode] = useState<ExamMode>('mixed');
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [level, setLevel] = useState<Level | 0>(0);
  const [count, setCount] = useState(10);
  const [duration, setDuration] = useState(15);
  const [session, setSession] = useState<Question[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuestionResponse>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [examResults, setExamResults] = useState<{ question: Question; result: ExerciseResult }[]>([]);
  const [error, setError] = useState('');
  const finishedRef = useRef(false);

  const finish = () => {
    if (!session || finishedRef.current) return;
    finishedRef.current = true;
    const results = session.map((question) => ({
      question,
      result: gradeQuestion(question, responses[question.id] ?? ''),
    }));
    setExamResults(results);
    results.forEach(({ question, result }) => onRecordAttempt(question, result.correct));
    setSubmitted(true);
  };

  useEffect(() => {
    if (!session || submitted) return;
    const timer = window.setInterval(() => setTimeLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [session, submitted]);

  useEffect(() => {
    if (session && timeLeft === 0 && !submitted) finish();
  }, [timeLeft]);

  const launch = (selected: Question[], minutes = duration) => {
    if (!selected.length) {
      setError('Aucune question ne correspond à cette configuration.');
      return;
    }
    finishedRef.current = false;
    setError('');
    setSession(selected);
    setCurrentIndex(0);
    setResponses({});
    setExamResults([]);
    setTimeLeft(minutes * 60);
    setSubmitted(false);
  };

  const start = () => {
    if (mode === 'targeted' && selectedThemes.length !== 1) {
      setError('Choisissez une spécialité pour l’entraînement ciblé.');
      return;
    }
    if (mode === 'mixed' && selectedThemes.length < 2) {
      setError('Choisissez au moins deux spécialités pour l’entraînement mixte.');
      return;
    }
    const selected = selectExamQuestions(questions.filter((question) => !question.blanks), {
      themeIds: selectedThemes,
      level: level || undefined,
      count,
      recentIds: progress.recentQuestions,
    });
    launch(selected);
  };

  const startSimulation = () => {
    const selected = selectBalancedQuestions(questions.filter((question) => question.source && !question.blanks), 20);
    launch(selected, 20);
  };

  const startClozeSimulation = () => {
    const selected = selectExamQuestions(questions.filter((question) => question.blanks), {
      themeIds: [],
      count: 1,
      recentIds: progress.recentQuestions,
    });
    launch(selected, 5);
  };

  const toggleTheme = (themeId: string) => {
    setSelectedThemes((previous) => previous.includes(themeId) ? previous.filter((id) => id !== themeId) : [...previous, themeId]);
  };

  if (session && !submitted) {
    const question = session[currentIndex];
    const minutes = Math.floor(timeLeft / 60);
    const seconds = String(timeLeft % 60).padStart(2, '0');
    return (
      <section className="exam-runner">
        <div className="exam-topline">
          <div>
            <p className="eyebrow">Mode concours</p>
            <h1>Épreuve en cours</h1>
          </div>
          <div className={timeLeft < 60 ? 'timer timer-danger' : 'timer'}>{minutes}:{seconds}</div>
        </div>
        <p className="exam-notice">Aucun indice ni correction n’est affiché avant la remise de la copie.</p>
        <div className="question-palette" aria-label="Questions de l’épreuve">
          {session.map((item, index) => (
            <button
              key={item.id}
              className={index === currentIndex ? 'palette-item palette-current' : responses[item.id] ? 'palette-item palette-answered' : 'palette-item'}
              onClick={() => setCurrentIndex(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <div className="question-meta">
          <Badge tone="accent">{question.type}</Badge>
          <Badge>Niveau {question.level}</Badge>
          <Badge>{themes.find((theme) => theme.id === question.themeId)?.title}</Badge>
        </div>
        {question.source && <p className="question-source">{question.source}</p>}
        <h2 className="question-prompt">{question.prompt}</h2>
        {question.instruction && <p className="question-instruction">{question.instruction}</p>}
        <QuestionRenderer
          question={question}
          response={responses[question.id] ?? ''}
          onResponse={(response) => setResponses((previous) => ({ ...previous, [question.id]: response }))}
        />
        <div className="session-actions">
          <button className="button button-secondary" disabled={currentIndex === 0} onClick={() => setCurrentIndex((index) => index - 1)}>Précédente</button>
          <button className="button button-secondary" disabled={currentIndex === session.length - 1} onClick={() => setCurrentIndex((index) => index + 1)}>Suivante</button>
          <button className="button button-primary" onClick={finish}>Remettre la copie</button>
        </div>
      </section>
    );
  }

  if (session && submitted) {
    const correctCount = examResults.reduce((total, item) => total + (item.result.correctCount ?? (item.result.correct ? 1 : 0)), 0);
    const totalCount = examResults.reduce((total, item) => total + (item.result.totalCount ?? 1), 0);
    return (
      <section className="session-summary">
        <p className="eyebrow">Copie remise</p>
        <h1>{correctCount} / {totalCount}</h1>
        <p>{totalCount ? Math.round((correctCount / totalCount) * 100) : 0} % de réponses correctes.</p>
        <button className="button button-primary" onClick={() => { setSession(null); setSubmitted(false); }}>Nouvelle épreuve</button>
        <div className="review-list">
          <h2>Correction détaillée</h2>
          {examResults.map(({ question, result }) => (
            <article className="review-item" key={question.id}>
              <Badge tone={result.correct ? 'success' : 'danger'}>{result.correct ? 'Correct' : 'Incorrect'}</Badge>
              <p>{question.prompt}</p>
              <strong>Réponse attendue : {result.expectedLabel}</strong>
              <p>{question.explanation}</p>
              {question.blanks && (
                <div className="cloze-corrections">
                  {question.blanks.map((blank, index) => (
                    <p key={blank.id}><strong>Item {index + 1} : {blank.answer}</strong> — {blank.explanation}</p>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Préparation au concours"
        title="Mode concours – HSGQG"
        description="Composez une épreuve chronométrée, sans indice, puis consultez la correction complète."
        actions={<Badge tone="accent">Simulation pédagogique</Badge>}
      />
      <section className="panel exam-profile">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Analyse des sujets {hsgqgProfile.years.join(', ')}</p>
            <h2>Profil HSGQG observé</h2>
          </div>
          <Badge tone="accent">{hsgqgProfile.uniqueExams} sujets uniques</Badge>
        </div>
        <p className="muted">{hsgqgProfile.note}</p>
        <div className="exam-profile-parts">
          {hsgqgProfile.parts.map((part) => (
            <article key={part.title}>
              <strong>{part.title} · {part.points} pts</strong>
              <p>{part.description}</p>
            </article>
          ))}
        </div>
        <h3>Formats de Connaissance de la langue</h3>
        <div className="format-list">
          {languageFormats.map((format) => <Badge key={format.id}>{format.label}</Badge>)}
        </div>
        <p className="muted">{hsgqgProfile.duration}. La simulation ci-dessous porte uniquement sur la connaissance de la langue et équilibré les dix formats.</p>
        <div className="panel-actions">
          <button className="button button-primary" onClick={startSimulation}>Lancer une simulation CL équilibrée · 20 questions</button>
          <button className="button button-secondary" onClick={startClozeSimulation}>Lancer un texte à trous HSGQG · 5 items</button>
        </div>
        <p className="exam-disclaimer">Cette simulation ne reproduit pas l’épreuve complète : elle ne comprend pas les épreuves de compréhension et de production orale ou écrite.</p>
      </section>
      <div className="exam-config-grid">
        <section className="panel">
          <h2>Type d’entraînement</h2>
          <div className="mode-selector">
            {([
              ['targeted', 'Entraînement ciblé', 'Une spécialité précise'],
              ['mixed', 'Entraînement mixte', 'Plusieurs spécialités'],
              ['simulation', 'Simulation d’examen', 'Toutes les spécialités'],
            ] as [ExamMode, string, string][]).map(([value, label, description]) => (
              <label className={mode === value ? 'mode-card mode-card-active' : 'mode-card'} key={value}>
                <input type="radio" name="exam-mode" checked={mode === value} onChange={() => setMode(value)} />
                <strong>{label}</strong>
                <small>{description}</small>
              </label>
            ))}
          </div>
          <h2>Spécialités</h2>
          <p className="muted">La simulation utilise toutes les spécialités si aucune case n’est cochée.</p>
          <div className="theme-checklist">
            {themes.map((theme) => (
              <label key={theme.id}>
                <input type="checkbox" checked={selectedThemes.includes(theme.id)} onChange={() => toggleTheme(theme.id)} />
                {theme.title}
              </label>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Paramètres de l’épreuve</h2>
          <label className="field-label">
            <span>Niveau</span>
            <select value={level} onChange={(event) => setLevel(Number(event.target.value) as Level | 0)}>
              <option value={0}>Tous les niveaux</option>
              {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>Niveau {value}</option>)}
            </select>
          </label>
          <label className="field-label">
            <span>Nombre de questions</span>
            <input type="number" min={1} max={questions.length} value={count} onChange={(event) => setCount(Math.max(1, Math.min(questions.length, Number(event.target.value))))} />
          </label>
          <label className="field-label">
            <span>Durée en minutes</span>
            <input type="number" min={1} max={180} value={duration} onChange={(event) => setDuration(Math.max(1, Math.min(180, Number(event.target.value))))} />
          </label>
          <button className="button button-primary" onClick={start}>Générer l’épreuve</button>
          {error && <p className="form-error">{error}</p>}
          <p className="exam-disclaimer">Cette simulation ne prétend pas reproduire la structure ou la répartition officielle de l’épreuve HSGQG.</p>
        </section>
      </div>
    </div>
  );
}
