import { useCallback, useEffect, useState } from 'react';
import type { QuestionResult, QuizMode, QuizQuestion, Screen } from './types';
import { COUNTRIES } from './data/countries';
import { loadWorldGeoJson, type WorldFeatureCollection } from './data/worldGeo';
import { generateQuestions, SESSION_LENGTH } from './utils/quiz';
import { useTheme } from './hooks/useTheme';
import { useStats } from './hooks/useStats';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { SummaryScreen } from './components/SummaryScreen';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { stats, recordGame } = useStats();

  const [screen, setScreen] = useState<Screen>('home');
  const [mode, setMode] = useState<QuizMode>('capital');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [sessionKey, setSessionKey] = useState(0);

  const [geoData, setGeoData] = useState<WorldFeatureCollection | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    loadWorldGeoJson()
      .then(setGeoData)
      .catch((err: unknown) => {
        setGeoError(err instanceof Error ? err.message : 'Ошибка загрузки карты');
      });
  }, []);

  const startSession = useCallback((pool = COUNTRIES, limit = SESSION_LENGTH) => {
    setQuestions(generateQuestions(pool, COUNTRIES, limit));
    setResults([]);
    setSessionKey((k) => k + 1);
    setScreen('quiz');
  }, []);

  const handleComplete = useCallback(
    (sessionResults: QuestionResult[]) => {
      setResults(sessionResults);
      const correct = sessionResults.filter((r) =>
        mode === 'location' ? r.capitalCorrect && r.locationCorrect : r.capitalCorrect
      ).length;
      recordGame(correct, sessionResults.length);
      setScreen('summary');
    },
    [mode, recordGame]
  );

  const handleRetryErrors = useCallback(() => {
    const wrongCountries = results
      .filter((r) =>
        mode === 'location' ? !(r.capitalCorrect && r.locationCorrect) : !r.capitalCorrect
      )
      .map((r) => r.question.country);
    if (wrongCountries.length > 0) {
      startSession(wrongCountries, wrongCountries.length);
    }
  }, [results, mode, startSession]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        showHomeButton={screen !== 'home'}
        onGoHome={() => setScreen('home')}
      />

      {screen === 'home' && (
        <HomeScreen
          mode={mode}
          onModeChange={setMode}
          onStart={() => startSession(COUNTRIES, SESSION_LENGTH)}
          stats={stats}
          totalCountries={COUNTRIES.length}
        />
      )}

      {screen === 'quiz' && (
        <>
          {geoError ? (
            <div className="mx-auto my-20 max-w-md rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
              <p className="font-semibold">{geoError}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Обновить страницу
              </button>
            </div>
          ) : !geoData ? (
            <div className="flex flex-1 items-center justify-center p-10 text-slate-500 dark:text-slate-400">
              Загрузка карты мира…
            </div>
          ) : (
            <QuizScreen
              key={sessionKey}
              mode={mode}
              questions={questions}
              geoData={geoData}
              theme={theme}
              onComplete={handleComplete}
            />
          )}
        </>
      )}

      {screen === 'summary' && (
        <SummaryScreen
          mode={mode}
          results={results}
          onRestart={() => startSession(COUNTRIES, SESSION_LENGTH)}
          onRetryErrors={handleRetryErrors}
          onGoHome={() => setScreen('home')}
        />
      )}
    </div>
  );
}

export default App;
