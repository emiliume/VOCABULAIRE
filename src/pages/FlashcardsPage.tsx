import { useEffect, useMemo, useState } from 'react';
import type { Flashcard, ProgressState } from '../types';
import { themes } from '../data/curriculum';
import { Badge, PageHeader } from '../components/UI';

export function FlashcardsPage({ cards, progress, onToggleKnown, onAddCard }: {
  cards: Flashcard[];
  progress: ProgressState;
  onToggleKnown: (cardId: string, known: boolean) => void;
  onAddCard: (card: Flashcard) => void;
}) {
  const [themeId, setThemeId] = useState('');
  const [shuffled, setShuffled] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [newCardTheme, setNewCardTheme] = useState(themes[0].id);
  const [formError, setFormError] = useState('');

  const orderedCards = useMemo(() => {
    const filtered = cards.filter((card) => !themeId || card.themeId === themeId);
    if (!shuffled) return filtered;
    const result = [...filtered];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const target = Math.floor(Math.random() * (index + 1));
      [result[index], result[target]] = [result[target], result[index]];
    }
    return result;
  }, [cards, themeId, shuffled]);

  useEffect(() => {
    setCurrentIndex(0);
    setFlipped(false);
  }, [themeId, shuffled]);

  const currentCard = orderedCards[currentIndex];
  const next = () => {
    setCurrentIndex((index) => orderedCards.length ? (index + 1) % orderedCards.length : 0);
    setFlipped(false);
  };

  const addCard = () => {
    if (!front.trim() || !back.trim()) {
      setFormError('Le recto et le verso sont obligatoires.');
      return;
    }
    onAddCard({
      id: `custom-card-${Date.now()}`,
      themeId: newCardTheme,
      front: front.trim(),
      back: back.trim(),
      custom: true,
    });
    setFront('');
    setBack('');
    setFormError('');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Mémorisation"
        title="Flashcards"
        description="Retournez les cartes, marquez ce que vous maîtrisez et constituez votre propre deck."
        actions={<Badge tone="accent">{cards.length} cartes</Badge>}
      />
      <section className="panel flashcard-controls">
        <label>
          <span>Spécialité</span>
          <select value={themeId} onChange={(event) => setThemeId(event.target.value)}>
            <option value="">Toutes les spécialités</option>
            {themes.map((theme) => <option key={theme.id} value={theme.id}>{theme.title}</option>)}
          </select>
        </label>
        <button className="button button-secondary" onClick={() => setShuffled((value) => !value)}>{shuffled ? 'Ordre initial' : 'Mélanger'}</button>
      </section>
      {currentCard ? (
        <section className="flashcard-stage">
          <div className="flashcard-meta">
            <Badge>{themes.find((theme) => theme.id === currentCard.themeId)?.title}</Badge>
            <span>{currentIndex + 1} / {orderedCards.length}</span>
            {progress.knownCards[currentCard.id] && <Badge tone="success">Maîtrisée</Badge>}
          </div>
          <button className="flashcard" onClick={() => setFlipped((value) => !value)} aria-label="Retourner la flashcard">
            <span className="flashcard-side">{flipped ? 'Verso' : 'Recto'}</span>
            <strong>{flipped ? currentCard.back : currentCard.front}</strong>
            <small>{flipped ? 'Cliquez pour voir le recto' : 'Cliquez pour révéler la réponse'}</small>
          </button>
          <div className="flashcard-actions">
            <button className="button button-secondary" onClick={() => { onToggleKnown(currentCard.id, false); next(); }}>À revoir</button>
            <button className="button button-primary" onClick={() => { onToggleKnown(currentCard.id, true); next(); }}>Je la maîtrise</button>
            <button className="button button-ghost" onClick={next}>Carte suivante</button>
          </div>
        </section>
      ) : (
        <p className="muted">Aucune carte dans cette spécialité.</p>
      )}
      <section className="panel custom-card-panel">
        <div>
          <p className="eyebrow">Banque personnelle</p>
          <h2>Ajouter une flashcard</h2>
          <p className="muted">Les cartes personnelles sont enregistrées dans ce navigateur.</p>
        </div>
        <div className="custom-card-form">
          <label className="field-label"><span>Recto</span><input value={front} onChange={(event) => setFront(event.target.value)} placeholder="Notion ou expression" /></label>
          <label className="field-label"><span>Verso</span><textarea rows={2} value={back} onChange={(event) => setBack(event.target.value)} placeholder="Définition, usage ou exemple" /></label>
          <label className="field-label"><span>Spécialité</span><select value={newCardTheme} onChange={(event) => setNewCardTheme(event.target.value)}>{themes.map((theme) => <option key={theme.id} value={theme.id}>{theme.title}</option>)}</select></label>
          <button className="button button-primary" onClick={addCard}>Ajouter la carte</button>
          {formError && <p className="form-error">{formError}</p>}
        </div>
      </section>
    </div>
  );
}
