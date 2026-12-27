import type { ProgressState } from '../types';
import { createInitialProgress } from './progress';

const storageKey = 'cl-connaissance-de-la-langue-v1';

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...createInitialProgress(), ...parsed };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: ProgressState): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    return;
  }
}

export function clearProgress(): void {
  localStorage.removeItem(storageKey);
}

export function downloadJson(filename: string, value: unknown): void {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function downloadCsv(filename: string, rows: (string | number)[][]): void {
  const content = rows
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
