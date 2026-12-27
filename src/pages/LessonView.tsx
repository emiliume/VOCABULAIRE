import type { Lesson, LessonStatus, ProgressState, Question } from '../types';
import { themes } from '../data/curriculum';
import { Badge, PageHeader } from '../components/UI';

const statusLabels: Record<LessonStatus, string> = {
  todo: 'À apprendre',
  learning: 'En cours',
  mastered: 'Maîtrisé',
};

export function LessonView({ lesson, progress, questions, onBack, onStatus, onStartPractice }: {
  lesson: Lesson;
  progress: ProgressState;
  questions: Question[];
  onBack: () => void;
  onStatus: (lessonId: string, status: LessonStatus) => void;
  onStartPractice: (questionIds: string[]) => void;
}) {
  const theme = themes.find((item) => item.id === lesson.themeId);
  const currentStatus = progress.lessonStatus[lesson.id] ?? 'todo';
  const lessonQuestions = questions.filter((question) => question.lessonId === lesson.id);
  const practiceQuestions = lessonQuestions.length ? lessonQuestions : questions.filter((question) => question.themeId === lesson.themeId);

  return (
    <article className="lesson-view">
      <button className="link-button back-link" onClick={onBack}>← Retour à la bibliothèque</button>
      <PageHeader
        eyebrow={theme?.title}
        title={lesson.title}
        description={lesson.summary}
        actions={<Badge tone="accent">Niveau {lesson.level}</Badge>}
      />
      <div className="status-selector" aria-label="Statut de la leçon">
        {(Object.keys(statusLabels) as LessonStatus[]).map((status) => (
          <button
            key={status}
            className={currentStatus === status ? 'status-button status-active' : 'status-button'}
            aria-pressed={currentStatus === status}
            onClick={() => onStatus(lesson.id, status)}
          >
            {statusLabels[status]}
          </button>
        ))}
      </div>

      <section className="lesson-section objectives-section">
        <h2>Objectifs</h2>
        <ul className="objective-list">
          {lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}
        </ul>
      </section>

      {lesson.sections.map((section) => (
        <section className="lesson-section" key={section.title}>
          <h2>{section.title}</h2>
          {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}

      {lesson.comparison && (
        <section className="lesson-section">
          <h2>{lesson.comparison.title}</h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead><tr>{lesson.comparison.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
              <tbody>
                {lesson.comparison.rows.map((row) => (
                  <tr key={row.join('-')}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="lesson-section">
        <h2>Exemples analysés</h2>
        <div className="example-list">
          {lesson.examples.map((example) => (
            <div className="example-card" key={example.sentence}>
              <p className="example-sentence">{example.sentence}</p>
              <p>{example.analysis}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lesson-section pitfalls-section">
        <h2>Pièges et erreurs fréquentes</h2>
        <ul>
          {lesson.pitfalls.map((pitfall) => <li key={pitfall}>{pitfall}</li>)}
        </ul>
      </section>

      <section className="lesson-section revision-section">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Fiche de révision</p>
            <h2>À retenir</h2>
          </div>
          <Badge tone={currentStatus === 'mastered' ? 'success' : 'accent'}>{statusLabels[currentStatus]}</Badge>
        </div>
        <ul className="revision-list">
          {lesson.revision.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <button className="button button-primary" onClick={() => onStartPractice(practiceQuestions.map((question) => question.id))}>
          S’exercer sur cette notion
        </button>
      </section>
    </article>
  );
}
