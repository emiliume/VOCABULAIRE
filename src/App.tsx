import { useEffect, useMemo, useState } from 'react';
import type { Flashcard, LessonStatus, PageId, ProgressState, Question } from './types';
import { lessons, themes } from './data/curriculum';
import { flashcards as baseFlashcards } from './data/flashcards';
import { questions as baseQuestions } from './data/questions';
import { examQuestions } from './data/examQuestions';
import { clozeQuestions } from './data/clozeQuestions';
import { createInitialProgress, recordAttempt as recordAttemptState } from './lib/progress';
import { clearProgress, loadProgress, saveProgress } from './lib/storage';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { LessonLibrary } from './pages/LessonLibrary';
import { LessonView } from './pages/LessonView';
import { Exercises } from './pages/Exercises';
import { Exam } from './pages/Exam';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { Errors } from './pages/Errors';
import { ProgressPage } from './pages/ProgressPage';
import { Settings } from './pages/Settings';

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [page, setPage] = useState<PageId>('dashboard');
  const [lessonOpen, setLessonOpen] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState(lessons[0].id);
  const [practiceQuestionIds, setPracticeQuestionIds] = useState<string[] | undefined>(undefined);
  const [practiceRequest, setPracticeRequest] = useState(0);
  const [notice, setNotice] = useState('');
  const questions = useMemo(() => [...baseQuestions, ...examQuestions, ...clozeQuestions, ...progress.customQuestions], [progress.customQuestions]);
  const cards = useMemo(() => [...baseFlashcards, ...progress.customCards], [progress.customCards]);
  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId) ?? lessons[0];

  useEffect(() => saveProgress(progress), [progress]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const navigate = (nextPage: PageId) => {
    setPage(nextPage);
    if (nextPage === 'grammar' || nextPage === 'vocabulary') setLessonOpen(false);
  };

  const openLesson = (themeId: string, lessonId: string) => {
    const theme = themes.find((item) => item.id === themeId);
    setSelectedLessonId(lessonId);
    setLessonOpen(true);
    setPage(theme?.category === 'vocabulary' ? 'vocabulary' : 'grammar');
  };

  const startPractice = (questionIds?: string[]) => {
    setPracticeQuestionIds(questionIds);
    setPracticeRequest((value) => value + 1);
    setPage('exercises');
  };

  const recordQuestionAttempt = (question: Question, correct: boolean, source: 'practice' | 'exam') => {
    setProgress((previous) => recordAttemptState(previous, question, correct, source));
  };

  const reviseQuestion = (question: Question) => {
    const lesson = lessons.find((item) => item.id === question.lessonId) ?? lessons[0];
    openLesson(lesson.themeId, lesson.id);
  };

  const addQuestion = (question: Question) => {
    setProgress((previous) => ({ ...previous, customQuestions: [...previous.customQuestions, question] }));
    setNotice('Question personnelle ajoutée à la banque.');
  };

  const deleteQuestion = (questionId: string) => {
    setProgress((previous) => {
      const wrongCounts = { ...previous.wrongCounts };
      const lastResult = { ...previous.lastResult };
      delete wrongCounts[questionId];
      delete lastResult[questionId];
      return {
        ...previous,
        customQuestions: previous.customQuestions.filter((question) => question.id !== questionId),
        wrongCounts,
        lastResult,
        recentQuestions: previous.recentQuestions.filter((id) => id !== questionId),
      };
    });
  };

  let content;
  if (page === 'dashboard') {
    content = <Dashboard progress={progress} questions={questions} onNavigate={navigate} onOpenLesson={openLesson} onStartPractice={startPractice} />;
  } else if (page === 'grammar' || page === 'vocabulary') {
    content = lessonOpen ? (
      <LessonView
        lesson={selectedLesson}
        progress={progress}
        questions={questions}
        onBack={() => setLessonOpen(false)}
        onStatus={(lessonId, status: LessonStatus) => setProgress((previous) => ({ ...previous, lessonStatus: { ...previous.lessonStatus, [lessonId]: status } }))}
        onStartPractice={startPractice}
      />
    ) : (
      <LessonLibrary category={page} progress={progress} onOpenLesson={openLesson} />
    );
  } else if (page === 'exercises') {
    content = (
      <Exercises
        key={practiceRequest}
        questions={questions}
        progress={progress}
        initialQuestionIds={practiceQuestionIds}
        onRecordAttempt={(question, correct) => recordQuestionAttempt(question, correct, 'practice')}
        onReviseLesson={reviseQuestion}
      />
    );
  } else if (page === 'exam') {
    content = <Exam questions={questions} progress={progress} onRecordAttempt={(question, correct) => recordQuestionAttempt(question, correct, 'exam')} />;
  } else if (page === 'flashcards') {
    content = (
      <FlashcardsPage
        cards={cards}
        progress={progress}
        onToggleKnown={(cardId, known) => setProgress((previous) => ({ ...previous, knownCards: { ...previous.knownCards, [cardId]: known } }))}
        onAddCard={(card: Flashcard) => {
          setProgress((previous) => ({ ...previous, customCards: [...previous.customCards, card] }));
          setNotice('Flashcard personnelle ajoutée.');
        }}
      />
    );
  } else if (page === 'errors') {
    content = <Errors progress={progress} questions={questions} onReviseLesson={reviseQuestion} onStartReview={startPractice} />;
  } else if (page === 'progress') {
    content = <ProgressPage progress={progress} questions={questions} />;
  } else {
    content = (
      <Settings
        progress={progress}
        questions={questions}
        onUpdateGoal={(dailyGoal) => setProgress((previous) => ({ ...previous, dailyGoal }))}
        onAddQuestion={addQuestion}
        onDeleteQuestion={deleteQuestion}
        onImportQuestions={(items) => {
          setProgress((previous) => ({ ...previous, customQuestions: [...previous.customQuestions, ...items] }));
          setNotice(`${items.length} question(s) importée(s).`);
        }}
        onImportProgress={(value) => {
          setProgress(value);
          setNotice('Progression importée.');
        }}
        onReset={() => {
          clearProgress();
          setProgress(createInitialProgress());
          setPracticeQuestionIds(undefined);
          setNotice('Données locales réinitialisées.');
        }}
      />
    );
  }

  return (
    <>
      {notice && <div className="toast" role="status">{notice}</div>}
      <Layout currentPage={page} onNavigate={navigate}>{content}</Layout>
    </>
  );
}
