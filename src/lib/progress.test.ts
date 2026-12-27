import { describe, expect, it } from 'vitest';
import { questions } from '../data/questions';
import { createInitialProgress, getNextReview, getStreak, recordAttempt } from './progress';

const day = 24 * 60 * 60 * 1000;
const start = Date.UTC(2026, 0, 10, 12);

describe('recordAttempt', () => {
  it('enregistre une erreur et sa priorité de révision', () => {
    const question = questions[0];
    const progress = recordAttempt(createInitialProgress(), question, false, 'practice', start);
    expect(progress.wrongCounts[question.id]).toBe(1);
    expect(progress.lastResult[question.id]).toBe('incorrect');
    expect(progress.recentQuestions[0]).toBe(question.id);
    expect(getNextReview(progress, question.id)).toBe(start + day);
  });

  it('allonge l’intervalle après une deuxième erreur', () => {
    const question = questions[0];
    let progress = recordAttempt(createInitialProgress(), question, false, 'practice', start);
    progress = recordAttempt(progress, question, false, 'practice', start + day);
    expect(progress.wrongCounts[question.id]).toBe(2);
    expect(getNextReview(progress, question.id)).toBe(start + day + 3 * day);
  });
});

describe('getStreak', () => {
  it('compte les jours consécutifs', () => {
    const question = questions[0];
    let progress = createInitialProgress();
    progress = recordAttempt(progress, question, true, 'practice', start);
    progress = recordAttempt(progress, question, true, 'practice', start + day);
    expect(getStreak(progress.attempts, start + day)).toBe(2);
  });
});
