import { useEffect, useState } from 'react';
import type { ExerciseType, Level, ProgressState, Question } from '../types';
import { lessons, themes } from '../data/curriculum';
import { createInitialProgress } from '../lib/progress';
import { downloadCsv, downloadJson } from '../lib/storage';
import { Badge, PageHeader } from '../components/UI';

function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Question>;
  return typeof item.id === 'string'
    && typeof item.themeId === 'string'
    && typeof item.prompt === 'string'
    && typeof item.explanation === 'string'
    && typeof item.lessonId === 'string'
    && (typeof item.answer === 'string' || Array.isArray(item.answer));
}

export function Settings({ progress, questions, onUpdateGoal, onAddQuestion, onDeleteQuestion, onImportQuestions, onImportProgress, onReset }: {
  progress: ProgressState;
  questions: Question[];
  onUpdateGoal: (goal: number) => void;
  onAddQuestion: (question: Question) => void;
  onDeleteQuestion: (questionId: string) => void;
  onImportQuestions: (items: Question[]) => void;
  onImportProgress: (value: ProgressState) => void;
  onReset: () => void;
}) {
  const [themeId, setThemeId] = useState(themes[0].id);
  const [lessonId, setLessonId] = useState(lessons[0].id);
  const [subTheme, setSubTheme] = useState('');
  const [level, setLevel] = useState<Level>(3);
  const [type, setType] = useState<ExerciseType>('QCM');
  const [prompt, setPrompt] = useState('');
  const [choicesText, setChoicesText] = useState('');
  const [answer, setAnswer] = useState('');
  const [explanation, setExplanation] = useState('');
  const [tags, setTags] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    const themeLessons = lessons.filter((lesson) => lesson.themeId === themeId);
    if (!themeLessons.some((lesson) => lesson.id === lessonId)) setLessonId(themeLessons[0].id);
  }, [themeId, lessonId]);
  const customTypes = (['QCM', 'Texte à trous', 'Choix de la forme correcte', 'Transformation', "Correction d'erreurs", 'Analyse grammaticale', 'Texte à compléter', 'Formation lexicale', 'Discrimination grammaticale'] as ExerciseType[]);

  const addQuestion = () => {
    if (!prompt.trim() || !answer.trim() || !explanation.trim() || !subTheme.trim()) {
      setError('Le thème secondaire, l’énoncé, la réponse et l’explication sont obligatoires.');
      return;
    }
    const choices = choicesText.split('\n').map((choice) => choice.trim()).filter(Boolean);
    if (type === 'QCM' && choices.length < 2) {
      setError('Un QCM personnel nécessite au moins deux choix, un par ligne.');
      return;
    }
    onAddQuestion({
      id: `custom-question-${Date.now()}`,
      themeId,
      lessonId,
      subTheme: subTheme.trim(),
      level,
      type,
      prompt: prompt.trim(),
      choices: choices.length ? choices : undefined,
      answer: answer.trim(),
      explanation: explanation.trim(),
      tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
    });
    setPrompt('');
    setChoicesText('');
    setAnswer('');
    setExplanation('');
    setTags('');
    setSubTheme('');
    setError('');
    setMessage('Question personnelle ajoutée.');
  };

  const importQuestions = async (file: File | undefined) => {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!Array.isArray(parsed) || !parsed.every(isQuestion)) throw new Error('format');
      onImportQuestions(parsed);
      setMessage(`${parsed.length} question(s) importée(s).`);
      setError('');
    } catch {
      setError('Le fichier JSON de questions est invalide.');
    }
  };

  const importProgress = async (file: File | undefined) => {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as Partial<ProgressState>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.attempts)) throw new Error('format');
      onImportProgress({ ...createInitialProgress(), ...parsed });
      setMessage('Progression importée.');
      setError('');
    } catch {
      setError('Le fichier JSON de progression est invalide.');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Configuration et données"
        title="Paramètres"
        description="Gérez votre objectif, vos données locales et votre banque de questions extensible."
        actions={<Badge tone="accent">Stockage local</Badge>}
      />
      <div className="settings-grid">
        <section className="panel">
          <h2>Objectif quotidien</h2>
          <p className="muted">Nombre de réponses à enregistrer pour valider la journée.</p>
          <label className="field-label">
            <span>Objectif</span>
            <input type="number" min={1} max={100} value={progress.dailyGoal} onChange={(event) => onUpdateGoal(Math.max(1, Math.min(100, Number(event.target.value))))} />
          </label>
          <h2>Données locales</h2>
          <p className="muted">La progression, les cartes et les questions personnelles restent dans localStorage. Aucune clé API n’est exposée.</p>
          <div className="panel-actions">
            <button className="button button-secondary" onClick={() => downloadJson('cl-progression.json', progress)}>Exporter la progression</button>
            <button className="button button-secondary" onClick={() => downloadJson('cl-questions.json', questions)}>Exporter les questions JSON</button>
            <button className="button button-secondary" onClick={() => downloadCsv('cl-questions.csv', [
              ['id', 'themeId', 'level', 'type', 'prompt', 'answer', 'explanation'],
              ...questions.map((question) => [question.id, question.themeId, question.level, question.type, question.prompt, Array.isArray(question.answer) ? question.answer.join(' | ') : question.answer, question.explanation]),
            ])}>Exporter les questions CSV</button>
          </div>
          <div className="import-row">
            <label className="button button-ghost file-button">Importer une progression<input type="file" accept="application/json" onChange={(event) => importProgress(event.target.files?.[0])} /></label>
            <label className="button button-ghost file-button">Importer des questions<input type="file" accept="application/json" onChange={(event) => importQuestions(event.target.files?.[0])} /></label>
          </div>
          <button className="button button-danger" onClick={() => { if (window.confirm('Effacer toute la progression locale et les contenus personnels ?')) onReset(); }}>Réinitialiser les données</button>
        </section>

        <section className="panel">
          <h2>Banque de questions</h2>
          <p className="muted">{questions.length} question(s), dont {progress.customQuestions.length} personnelle(s).</p>
          <div className="question-form">
            <div className="form-grid">
              <label className="field-label"><span>Spécialité</span><select value={themeId} onChange={(event) => setThemeId(event.target.value)}>{themes.map((theme) => <option key={theme.id} value={theme.id}>{theme.title}</option>)}</select></label>
              <label className="field-label"><span>Leçon</span><select value={lessonId} onChange={(event) => setLessonId(event.target.value)}>{lessons.filter((lesson) => lesson.themeId === themeId).map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}</select></label>
              <label className="field-label"><span>Sous-thème</span><input value={subTheme} onChange={(event) => setSubTheme(event.target.value)} /></label>
              <label className="field-label"><span>Niveau</span><select value={level} onChange={(event) => setLevel(Number(event.target.value) as Level)}>{[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>Niveau {value}</option>)}</select></label>
              <label className="field-label"><span>Format</span><select value={type} onChange={(event) => setType(event.target.value as ExerciseType)}>{customTypes.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            </div>
            <label className="field-label"><span>Énoncé</span><textarea rows={2} value={prompt} onChange={(event) => setPrompt(event.target.value)} /></label>
            <label className="field-label"><span>Choix — un par ligne, si applicable</span><textarea rows={3} value={choicesText} onChange={(event) => setChoicesText(event.target.value)} /></label>
            <label className="field-label"><span>Réponse attendue</span><input value={answer} onChange={(event) => setAnswer(event.target.value)} /></label>
            <label className="field-label"><span>Explication détaillée</span><textarea rows={3} value={explanation} onChange={(event) => setExplanation(event.target.value)} /></label>
            <label className="field-label"><span>Tags — séparés par des virgules</span><input value={tags} onChange={(event) => setTags(event.target.value)} /></label>
            <button className="button button-primary" onClick={addQuestion}>Ajouter la question</button>
          </div>
          {message && <p className="form-success">{message}</p>}
          {error && <p className="form-error">{error}</p>}
          {progress.customQuestions.length > 0 && (
            <div className="custom-question-list">
              <h3>Questions personnelles</h3>
              {progress.customQuestions.map((question) => (
                <div className="custom-question-row" key={question.id}>
                  <span>{question.prompt}</span>
                  <button className="link-button" onClick={() => onDeleteQuestion(question.id)}>Supprimer</button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <section className="panel ai-note">
        <p className="eyebrow">Professeur de CL</p>
        <h2>Assistant IA non configuré</h2>
        <p className="muted">L’intégration IA nécessite un backend serveur pour ne jamais exposer de clé API. La version actuelle fonctionne sans service externe.</p>
      </section>
    </div>
  );
}
