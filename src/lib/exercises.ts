import type { ExerciseResult, Level, Question } from '../types';

export function normalizeText(value: string): string {
  return value
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?]+$/, '');
}

function answerLabels(answer: string | string[]): string {
  return Array.isArray(answer) ? answer.join(' ou ') : answer;
}

export function gradeQuestion(
  question: Question,
  response: string | Record<string, string>,
): ExerciseResult {
  if (question.blanks) {
    const answers = typeof response === 'string' ? {} : response;
    const correctCount = question.blanks.filter(
      (blank) => normalizeText(answers[blank.id] ?? '') === normalizeText(blank.answer),
    ).length;
    const totalCount = question.blanks.length;
    return {
      correct: correctCount === totalCount,
      responseLabel: question.blanks
        .map((blank, index) => `${index + 1}. ${answers[blank.id] || '—'}`)
        .join(' ; '),
      expectedLabel: question.blanks
        .map((blank, index) => `${index + 1}. ${blank.answer}`)
        .join(' ; '),
      correctCount,
      totalCount,
    };
  }

  if (question.type === 'Association' && question.pairs) {
    const answers = response as Record<string, string>;
    const correct = question.pairs.every(
      (pair) => normalizeText(answers[pair.left] ?? '') === normalizeText(pair.right),
    );
    return {
      correct,
      responseLabel: question.pairs
        .map((pair) => `${pair.left} → ${answers[pair.left] || '—'}`)
        .join(' ; '),
      expectedLabel: question.pairs.map((pair) => `${pair.left} → ${pair.right}`).join(' ; '),
    };
  }

  const textResponse = typeof response === 'string' ? response : '';
  const expected = Array.isArray(question.answer) ? question.answer : [question.answer];
  const correct = expected.some(
    (answer) => normalizeText(answer) === normalizeText(textResponse),
  );
  return {
    correct,
    responseLabel: textResponse || '—',
    expectedLabel: answerLabels(question.answer),
  };
}

export function shuffleQuestions(items: Question[]): Question[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export function selectExamQuestions(
  items: Question[],
  options: { themeIds: string[]; level?: Level; count: number; recentIds: string[] },
): Question[] {
  const filtered = items.filter((question) => {
    const themeMatches = options.themeIds.length === 0 || options.themeIds.includes(question.themeId);
    const levelMatches = !options.level || question.level === options.level;
    return themeMatches && levelMatches;
  });
  const recentIndex = (id: string) => options.recentIds.indexOf(id);
  return shuffleQuestions(filtered)
    .sort((a, b) => recentIndex(a.id) - recentIndex(b.id))
    .slice(0, options.count);
}

export function selectBalancedQuestions(items: Question[], count: number): Question[] {
  const groups = new Map<string, Question[]>();
  items.forEach((question) => {
    const key = question.examFormat ?? question.type;
    groups.set(key, [...(groups.get(key) ?? []), question]);
  });
  const shuffledGroups = [...groups.values()].map((group) => shuffleQuestions(group));
  const result: Question[] = [];
  let index = 0;
  while (result.length < count && shuffledGroups.some((group) => group.length > index)) {
    for (const group of shuffledGroups) {
      if (group[index] && result.length < count) result.push(group[index]);
    }
    index += 1;
  }
  return result;
}

export function filterQuestions(
  items: Question[],
  filters: { themeId?: string; level?: Level; type?: string },
): Question[] {
  return items.filter((question) => {
    if (filters.themeId && question.themeId !== filters.themeId) return false;
    if (filters.level && question.level !== filters.level) return false;
    if (filters.type && question.type !== filters.type) return false;
    return true;
  });
}
