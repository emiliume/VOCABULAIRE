import type { Attempt, ProgressState, Question, Theme } from '../types';

export const reviewIntervals = [1, 3, 7, 14, 30];

export function createInitialProgress(): ProgressState {
  return {
    lessonStatus: {},
    attempts: [],
    wrongCounts: {},
    lastResult: {},
    knownCards: {},
    customCards: [],
    customQuestions: [],
    recentQuestions: [],
    dailyGoal: 10,
  };
}

export function recordAttempt(
  progress: ProgressState,
  question: Question,
  correct: boolean,
  source: 'practice' | 'exam',
  timestamp = Date.now(),
): ProgressState {
  const attempt: Attempt = {
    id: `${question.id}-${timestamp}-${progress.attempts.length}`,
    questionId: question.id,
    themeId: question.themeId,
    correct,
    timestamp,
    source,
  };
  return {
    ...progress,
    attempts: [...progress.attempts, attempt],
    wrongCounts: correct
      ? progress.wrongCounts
      : { ...progress.wrongCounts, [question.id]: (progress.wrongCounts[question.id] ?? 0) + 1 },
    lastResult: { ...progress.lastResult, [question.id]: correct ? 'correct' : 'incorrect' },
    recentQuestions: [question.id, ...progress.recentQuestions.filter((id) => id !== question.id)].slice(0, 40),
  };
}

export function getDateKey(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, 10);
}

export function getStreak(attempts: Attempt[], now = Date.now()): number {
  const days = new Set(attempts.map((attempt) => getDateKey(attempt.timestamp)));
  const cursor = new Date(now);
  if (!days.has(getDateKey(cursor.getTime()))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  let streak = 0;
  while (days.has(getDateKey(cursor.getTime()))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export function getTodayAttempts(attempts: Attempt[], now = Date.now()): Attempt[] {
  const today = getDateKey(now);
  return attempts.filter((attempt) => getDateKey(attempt.timestamp) === today);
}

export function getThemeStats(progress: ProgressState, themeId: string) {
  const attempts = progress.attempts.filter((attempt) => attempt.themeId === themeId);
  const correct = attempts.filter((attempt) => attempt.correct).length;
  return {
    total: attempts.length,
    correct,
    accuracy: attempts.length ? Math.round((correct / attempts.length) * 100) : 0,
  };
}

export function getWeakThemes(progress: ProgressState, themes: Theme[]) {
  return themes
    .map((theme) => ({ theme, ...getThemeStats(progress, theme.id) }))
    .filter((item) => item.total > 0)
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 4);
}

export function getLastWrongAttempt(progress: ProgressState, questionId: string): Attempt | undefined {
  return [...progress.attempts]
    .reverse()
    .find((attempt) => attempt.questionId === questionId && !attempt.correct);
}

export function getNextReview(progress: ProgressState, questionId: string): number | undefined {
  const lastWrong = getLastWrongAttempt(progress, questionId);
  if (!lastWrong) return undefined;
  const wrongCount = progress.wrongCounts[questionId] ?? 1;
  const interval = reviewIntervals[Math.min(wrongCount - 1, reviewIntervals.length - 1)];
  return lastWrong.timestamp + interval * 24 * 60 * 60 * 1000;
}

export function getErrorItems(progress: ProgressState, questions: Question[]) {
  return questions
    .filter((question) => (progress.wrongCounts[question.id] ?? 0) > 0)
    .map((question) => {
      const nextReview = getNextReview(progress, question.id);
      return {
        question,
        wrongCount: progress.wrongCounts[question.id],
        nextReview,
        due: nextReview !== undefined && nextReview <= Date.now(),
      };
    })
    .sort((a, b) => (a.nextReview ?? 0) - (b.nextReview ?? 0));
}

export function getLastLessonAttempt(progress: ProgressState, lessonId: string, questions: Question[]) {
  const questionIds = new Set(questions.filter((question) => question.lessonId === lessonId).map((question) => question.id));
  return [...progress.attempts].reverse().find((attempt) => questionIds.has(attempt.questionId));
}
