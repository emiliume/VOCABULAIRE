import type { Category, LessonStatus, ProgressState } from '../types';
import { lessons, themes } from '../data/curriculum';
import { Badge, PageHeader, ProgressBar } from '../components/UI';

const statusLabels: Record<LessonStatus, string> = {
  todo: 'À apprendre',
  learning: 'En cours',
  mastered: 'Maîtrisé',
};

export function LessonLibrary({ category, progress, onOpenLesson }: {
  category: Category;
  progress: ProgressState;
  onOpenLesson: (themeId: string, lessonId: string) => void;
}) {
  const categoryThemes = themes.filter((theme) => theme.category === category);
  const title = category === 'grammar' ? 'Grammaire' : 'Vocabulaire';

  return (
    <div>
      <PageHeader
        eyebrow={category === 'grammar' ? 'Connaissance de la langue' : 'Enrichissement lexical'}
        title={title}
        description={category === 'grammar'
          ? 'Six domaines de grammaire pour comprendre les règles, les exceptions et les contrastes C1–C2.'
          : 'Trois domaines lexicaux pour travailler les préfixes, les expressions imagées et les familles de mots.'}
        actions={<Badge tone="accent">{categoryThemes.length} domaines</Badge>}
      />
      <div className="theme-grid">
        {categoryThemes.map((theme, themeIndex) => {
          const themeLessons = lessons.filter((lesson) => lesson.themeId === theme.id);
          const mastered = themeLessons.filter((lesson) => progress.lessonStatus[lesson.id] === 'mastered').length;
          return (
            <section className="theme-card" key={theme.id}>
              <div className="theme-card-header">
                <span className="theme-number">{String(themes.indexOf(theme) + 1).padStart(2, '0')}</span>
                <div>
                  <p className="eyebrow">{theme.subtitle}</p>
                  <h2>{theme.title}</h2>
                </div>
                <Badge>{themeLessons.length} leçons</Badge>
              </div>
              <p>{theme.description}</p>
              <div className="theme-progress">
                <ProgressBar value={themeLessons.length ? (mastered / themeLessons.length) * 100 : 0} />
                <small>{mastered} / {themeLessons.length} maîtrise(s)</small>
              </div>
              <div className="lesson-list">
                {themeLessons.map((lesson) => {
                  const status = progress.lessonStatus[lesson.id] ?? 'todo';
                  return (
                    <button className="lesson-row" key={lesson.id} onClick={() => onOpenLesson(theme.id, lesson.id)}>
                      <span className="lesson-index">{String(themeIndex + 1)}.{String(themeLessons.indexOf(lesson) + 1).padStart(2, '0')}</span>
                      <span>
                        <strong>{lesson.title}</strong>
                        <small>{lesson.summary}</small>
                      </span>
                      <Badge tone={status === 'mastered' ? 'success' : status === 'learning' ? 'accent' : 'neutral'}>{statusLabels[status]}</Badge>
                      <span className="lesson-level">N{lesson.level}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
