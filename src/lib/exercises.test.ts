import { describe, expect, it } from 'vitest';
import { questions } from '../data/questions';
import { filterQuestions, gradeQuestion, selectExamQuestions } from './exercises';

describe('gradeQuestion', () => {
  it('valide une réponse QCM', () => {
    const question = questions.find((item) => item.id === 'q001')!;
    expect(gradeQuestion(question, 'dont').correct).toBe(true);
    expect(gradeQuestion(question, 'que').correct).toBe(false);
  });

  it('accepte les variantes typographiques d’une réponse texte', () => {
    const question = questions.find((item) => item.id === 'q003')!;
    expect(gradeQuestion(question, 'marie lui en a parlé').correct).toBe(true);
    expect(gradeQuestion(question, 'Marie lui a parlé.').correct).toBe(false);
  });

  it('note une association complète', () => {
    const question = questions.find((item) => item.id === 'q004')!;
    const response = { qui: 'sujet', que: 'COD', dont: 'complément de de', où: 'lieu ou temps' };
    expect(gradeQuestion(question, response).correct).toBe(true);
    expect(gradeQuestion(question, { ...response, qui: 'COD' }).correct).toBe(false);
  });
});

describe('filtres de questions', () => {
  it('filtre par spécialité, niveau et format', () => {
    const result = filterQuestions(questions, { themeId: 'pronoms', level: 5, type: 'Transformation' });
    expect(result.map((question) => question.id)).toEqual(['q003']);
  });

  it('limite la sélection d’examen et respecte la spécialité', () => {
    const result = selectExamQuestions(questions, { themeIds: ['accords'], count: 2, recentIds: [] });
    expect(result).toHaveLength(2);
    expect(result.every((question) => question.themeId === 'accords')).toBe(true);
  });
});
