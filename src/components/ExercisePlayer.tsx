import { useState } from 'react';
import type { ExerciseResult, Question } from '../types';
import { gradeQuestion } from '../lib/exercises';
import { themes } from '../data/curriculum';
import { Badge, EmptyState } from './UI';
import { QuestionRenderer, type QuestionResponse } from './QuestionRenderer';

export function ExercisePlayer({ questions, onRecordAttempt, onReviseLesson, onExit }: {
  questions: Question[];
  onRecordAttempt: (question: Question, correct: boolean) => void;
  onReviseLesson: (question: Question) => void;
  onExit: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [response, setResponse] = useState<QuestionResponse>('');
  const [result, setResult] = useState<ExerciseResult | null>(null);
  const [answers, setAnswers] = useState<{ question: Question; result: ExerciseResult }[]>([]);
  const [finished, setFinished] = useState(false);

  if (!questions.length) {
    return <EmptyState title="Aucune question sélectionnée" description="Choisissez des filtres ou revenez à la configuration." action={<button className="button button-primary" onClick={onExit}>Retour</button>} />;
  }

  const question = questions[currentIndex];
  const theme = themes.find((item) => item.id === question.themeId);
  const correctCount = answers.reduce((total, item) => total + (item.result.correctCount ?? (item.result.correct ? 1 : 0)), 0);
  const totalCount = answers.reduce((total, item) => total + (item.result.totalCount ?? 1), 0);

  const submit = () => {
    if (result) return;
    const nextResult = gradeQuestion(question, response);
    setResult(nextResult);
    setAnswers((previous) => [...previous, { question, result: nextResult }]);
    onRecordAttempt(question, nextResult.correct);
  };

  const next = () => {
    if (currentIndex === questions.length - 1) {
      setFinished(true);
      return;
    }
    setCurrentIndex((index) => index + 1);
    setResponse('');
    setResult(null);
  };

  if (finished) {
    const wrongAnswers = answers.filter((item) => !item.result.correct);
    return (
      <section className="session-summary">
        <p className="eyebrow">Série terminée</p>
        <h1>{correctCount} / {totalCount}</h1>
        <p>{totalCount ? Math.round((correctCount / totalCount) * 100) : 0} % de réponses correctes.</p>
        <div className="summary-actions">
          <button className="button button-primary" onClick={onExit}>Nouvelle série</button>
          {wrongAnswers.length > 0 && <button className="button button-secondary" onClick={() => wrongAnswers[0] && onReviseLesson(wrongAnswers[0].question)}>Réviser une notion</button>}
        </div>
        {wrongAnswers.length > 0 && (
          <div className="review-list">
            <h2>Questions à revoir</h2>
            {wrongAnswers.map(({ question: wrongQuestion, result: wrongResult }) => (
              <article className="review-item" key={wrongQuestion.id}>
                <p>{wrongQuestion.prompt}</p>
                <strong>Réponse attendue : {wrongResult.expectedLabel}</strong>
                <button className="link-button" onClick={() => onReviseLesson(wrongQuestion)}>Réviser cette notion</button>
              </article>
            ))}
          </div>
        )}
      </section>
    );
  }

  const answersForQuestion = typeof response === 'string' ? {} : response;
  const responseComplete = question.blanks
    ? question.blanks.every((blank) => Boolean(answersForQuestion[blank.id]))
    : question.type === 'Association' && question.pairs
      ? question.pairs.every((pair) => Boolean(answersForQuestion[pair.left]))
      : typeof response === 'string' && Boolean(response);
  const canSubmit = responseComplete && !result;

  return (
    <section className="exercise-player">
      <div className="session-topline">
        <span>Question {currentIndex + 1} / {questions.length}</span>
        <span>{correctCount} bonne(s) réponse(s)</span>
      </div>
      <div className="question-meta">
        <Badge tone="accent">{question.type}</Badge>
        <Badge>Niveau {question.level}</Badge>
        <Badge>{theme?.title}</Badge>
      </div>
      {question.source && <p className="question-source">{question.source}</p>}
      <h1 className="question-prompt">{question.prompt}</h1>
      {question.instruction && <p className="question-instruction">{question.instruction}</p>}
      <QuestionRenderer question={question} response={response} onResponse={setResponse} />
      {result && (
        <div className={result.correct ? 'feedback feedback-success' : 'feedback feedback-danger'}>
          <strong>{question.blanks ? `${result.correctCount} / ${result.totalCount} item(s) correct(s)` : result.correct ? 'Bonne réponse' : 'Réponse incorrecte'}</strong>
          {!result.correct && <p>Réponse attendue : {result.expectedLabel}</p>}
          <p>{question.explanation}</p>
          {question.blanks && (
            <div className="cloze-corrections">
              {question.blanks.map((blank, index) => (
                <p key={blank.id}><strong>Item {index + 1} : {blank.answer}</strong> — {blank.explanation}</p>
              ))}
            </div>
          )}
          {!result.correct && typeof response === 'string' && question.whyWrong?.[response] && (
            <p>{question.whyWrong[response]}</p>
          )}
          <button className="link-button" onClick={() => onReviseLesson(question)}>Réviser cette notion</button>
        </div>
      )}
      <div className="session-actions">
        {!result ? (
          <button className="button button-primary" disabled={!canSubmit} onClick={submit}>Valider</button>
        ) : (
          <button className="button button-primary" onClick={next}>{currentIndex === questions.length - 1 ? 'Voir le résultat' : 'Question suivante'}</button>
        )}
        <button className="button button-ghost" onClick={onExit}>Quitter la série</button>
      </div>
    </section>
  );
}
