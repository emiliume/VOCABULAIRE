import { describe, expect, it } from 'vitest';
import { clozeQuestions } from '../data/clozeQuestions';
import { themes } from '../data/curriculum';
import { gradeQuestion } from './exercises';

describe('textes à trous HSGQG', () => {
  it('contient neuf textes de cinq items avec quatre choix chacun', () => {
    expect(clozeQuestions).toHaveLength(9);
    clozeQuestions.forEach((question) => {
      expect(question.blanks).toHaveLength(5);
      question.blanks?.forEach((blank) => {
        expect(blank.choices).toHaveLength(4);
        expect(question.passage).toContain(`{{${blank.id}}}`);
      });
    });
    expect(new Set(clozeQuestions.map((question) => question.themeId))).toEqual(new Set(themes.map((theme) => theme.id)));
  });

  it('note chaque item séparément', () => {
    const question = clozeQuestions[0];
    const blanks = question.blanks!;
    const correctResponse = Object.fromEntries(blanks.map((blank) => [blank.id, blank.answer]));
    const result = gradeQuestion(question, correctResponse);
    expect(result.correct).toBe(true);
    expect(result.correctCount).toBe(5);
    expect(result.totalCount).toBe(5);

    const incorrectResponse = { ...correctResponse, [blanks[0].id]: 'choix incorrect' };
    const incorrectResult = gradeQuestion(question, incorrectResponse);
    expect(incorrectResult.correct).toBe(false);
    expect(incorrectResult.correctCount).toBe(4);
  });
});
