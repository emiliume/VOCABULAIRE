import { describe, expect, it } from 'vitest';
import { examQuestions } from '../data/examQuestions';
import { hsgqgProfile, languageFormats } from '../data/examProfiles';
import { selectBalancedQuestions } from './exercises';

describe('banque HSGQG', () => {
  it('contient 30 questions originales avec format et source', () => {
    expect(examQuestions).toHaveLength(30);
    expect(new Set(examQuestions.map((question) => question.id)).size).toBe(30);
    expect(examQuestions.every((question) => question.source && question.examFormat)).toBe(true);
  });

  it('couvre les dix formats du profil', () => {
    const formats = new Set(examQuestions.map((question) => question.examFormat));
    expect(formats.size).toBe(languageFormats.length);
    languageFormats.forEach((format) => expect(formats.has(format.id)).toBe(true));
  });

  it('équilibre une simulation de 20 questions sur les formats', () => {
    const selected = selectBalancedQuestions(examQuestions, 20);
    expect(selected).toHaveLength(20);
    const counts = selected.reduce<Record<string, number>>((result, question) => {
      const key = question.examFormat ?? question.type;
      result[key] = (result[key] ?? 0) + 1;
      return result;
    }, {});
    expect(Object.keys(counts)).toHaveLength(10);
    Object.values(counts).forEach((count) => expect(count).toBe(2));
  });

  it('totalise 20 points dans le profil observé', () => {
    expect(hsgqgProfile.parts.reduce((total, part) => total + part.points, 0)).toBe(20);
    expect(hsgqgProfile.uniqueExams).toBe(4);
  });
});
