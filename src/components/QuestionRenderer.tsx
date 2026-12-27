import type { Question } from '../types';

export type QuestionResponse = string | Record<string, string>;

export function QuestionRenderer({ question, response, onResponse }: {
  question: Question;
  response: QuestionResponse;
  onResponse: (response: QuestionResponse) => void;
}) {
  const blanks = question.blanks;
  const passage = question.passage;
  if (blanks && passage) {
    const answers = typeof response === 'string' ? {} : response;
    const parts = passage.split(/(\{\{[^}]+\}\})/g);
    return (
      <div className="cloze-container">
        <p className="cloze-passage">
          {parts.map((part) => {
            const match = part.match(/^\{\{([^}]+)\}\}$/);
            if (!match) return part;
            const blankIndex = blanks.findIndex((blank) => blank.id === match[1]);
            return <span className="cloze-blank" key={match[1]}>{`[${blankIndex + 1}]`}</span>;
          })}
        </p>
        {blanks.map((blank, blankIndex) => (
          <fieldset className="cloze-item" key={blank.id}>
            <legend>Item {blankIndex + 1}</legend>
            <div className="choice-list">
              {blank.choices.map((choice, choiceIndex) => (
                <label className={answers[blank.id] === choice ? 'choice choice-selected' : 'choice'} key={choice}>
                  <input
                    type="radio"
                    name={`${question.id}-${blank.id}`}
                    value={choice}
                    checked={answers[blank.id] === choice}
                    onChange={() => onResponse({ ...answers, [blank.id]: choice })}
                  />
                  <span className="choice-letter">{String.fromCharCode(65 + choiceIndex)}</span>
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    );
  }

  if (question.type === 'Association' && question.pairs) {
    const answers = typeof response === 'string' ? {} : response;
    const options = [...new Set(question.pairs.map((pair) => pair.right))];
    return (
      <div className="association-list">
        {question.pairs.map((pair) => (
          <label className="association-row" key={pair.left}>
            <span>{pair.left}</span>
            <select
              value={answers[pair.left] ?? ''}
              onChange={(event) => onResponse({ ...answers, [pair.left]: event.target.value })}
            >
              <option value="">Choisir une association</option>
              {options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
        ))}
      </div>
    );
  }

  if (question.choices) {
    return (
      <div className="choice-list">
        {question.choices.map((choice, index) => (
          <label className={response === choice ? 'choice choice-selected' : 'choice'} key={choice}>
            <input
              type="radio"
              name={question.id}
              value={choice}
              checked={response === choice}
              onChange={() => onResponse(choice)}
            />
            <span className="choice-letter">{String.fromCharCode(65 + index)}</span>
            <span>{choice}</span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <label className="answer-field">
      <span>Votre réponse</span>
      <textarea
        rows={3}
        value={typeof response === 'string' ? response : ''}
        onChange={(event) => onResponse(event.target.value)}
        placeholder="Écrivez la forme, la transformation ou la correction attendue"
      />
    </label>
  );
}
