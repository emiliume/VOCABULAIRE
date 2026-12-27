import type { ProgressState, Question } from '../types';
import { getErrorItems } from '../lib/progress';
import { Badge, EmptyState, PageHeader } from '../components/UI';

export function Errors({ progress, questions, onReviseLesson, onStartReview }: {
  progress: ProgressState;
  questions: Question[];
  onReviseLesson: (question: Question) => void;
  onStartReview: (questionIds: string[]) => void;
}) {
  const items = getErrorItems(progress, questions);
  const dueItems = items.filter((item) => item.due);
  const expectedLabel = (question: Question) => Array.isArray(question.answer) ? question.answer.join(' ou ') : question.answer;

  return (
    <div>
      <PageHeader
        eyebrow="Révision intelligente"
        title="Mon carnet d’erreurs"
        description="Les erreurs sont réintroduites selon un échéancier J+1, J+3, J+7, J+14 puis J+30."
        actions={dueItems.length > 0 ? <button className="button button-primary" onClick={() => onStartReview(dueItems.map((item) => item.question.id))}>Réviser les erreurs dues</button> : undefined}
      />
      {items.length ? (
        <div className="error-list">
          {items.map(({ question, wrongCount, nextReview, due }) => (
            <article className="error-card" key={question.id}>
              <div className="error-card-header">
                <Badge tone={due ? 'danger' : 'accent'}>{due ? 'Révision due' : 'Programmée'}</Badge>
                <span>{wrongCount} erreur(s)</span>
                {nextReview && <small>Prochaine révision : {new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(nextReview)}</small>}
              </div>
              <h2>{question.prompt}</h2>
              <p><strong>Réponse attendue :</strong> {expectedLabel(question)}</p>
              <p>{question.explanation}</p>
              <div className="panel-actions">
                <button className="button button-secondary" onClick={() => onStartReview([question.id])}>S’exercer à nouveau</button>
                <button className="link-button" onClick={() => onReviseLesson(question)}>Réviser cette notion</button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="Aucune erreur enregistrée" description="Vos réponses incorrectes apparaîtront ici avec leur échéancier de révision." />
      )}
    </div>
  );
}
