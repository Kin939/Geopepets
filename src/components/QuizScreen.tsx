import { useCallback, useEffect, useState } from 'react';
import type { QuestionResult, QuizMode, QuizQuestion } from '../types';
import type { WorldFeatureCollection } from '../data/worldGeo';
import type { Theme } from '../hooks/useTheme';
import { COUNTRY_BY_CCA3 } from '../data/countries';
import { getCountryFacts } from '../data/countryFacts';
import { WorldMap } from './WorldMap';

interface QuizScreenProps {
  mode: QuizMode;
  questions: QuizQuestion[];
  geoData: WorldFeatureCollection;
  theme: Theme;
  onComplete: (results: QuestionResult[]) => void;
}

export function QuizScreen({
  mode,
  questions,
  geoData,
  theme,
  onComplete,
}: QuizScreenProps) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Per-question state
  const [clickedCca3, setClickedCca3] = useState<string | null>(null);
  const [selectedCapitalCca3, setSelectedCapitalCca3] = useState<string | null>(null);

  const current = questions[index];
  const isPinMode = mode === 'capital-pin';
  const isLocationStep = mode === 'location' && clickedCca3 === null;
  const isAnswered = selectedCapitalCca3 !== null;
  const isLast = index === questions.length - 1;

  const progressPct = Math.round(((index + (isAnswered ? 1 : 0)) / questions.length) * 100);

  const handleLocationClick = useCallback(
    (cca3: string) => {
      if (!isLocationStep) return;
      setClickedCca3(cca3);
    },
    [isLocationStep]
  );

  const handleSelectCapital = useCallback(
    (optionCca3: string) => {
      if (isLocationStep || isAnswered || !current) return;
      setSelectedCapitalCca3(optionCca3);

      const capitalCorrect = optionCca3 === current.country.cca3;
      const locationCorrect =
        mode === 'location' ? clickedCca3 === current.country.cca3 : undefined;
      const isFullyCorrect =
        mode === 'location' ? capitalCorrect && Boolean(locationCorrect) : capitalCorrect;

      if (isFullyCorrect) {
        setScore((s) => s + 1);
        setStreak((st) => st + 1);
      } else {
        setStreak(0);
      }

      setResults((prev) => [
        ...prev,
        {
          question: current,
          mode,
          capitalCorrect,
          locationCorrect,
          selectedCapitalCca3: optionCca3,
          clickedLocationCca3: clickedCca3 ?? undefined,
        },
      ]);
    },
    [isLocationStep, isAnswered, current, mode, clickedCca3]
  );

  const handleNext = useCallback(() => {
    if (!isAnswered) return;
    if (isLast) {
      onComplete(results);
      return;
    }
    setIndex((i) => i + 1);
    setClickedCca3(null);
    setSelectedCapitalCca3(null);
  }, [isAnswered, isLast, onComplete, results]);

  // Keyboard shortcuts: 1–4 to pick capital option, Enter/Space for next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (!isLocationStep && !isAnswered && current) {
        const digit = Number(e.key);
        if (digit >= 1 && digit <= 4) {
          const opt = current.options[digit - 1];
          if (opt) {
            e.preventDefault();
            handleSelectCapital(opt.cca3);
          }
        }
      } else if (isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLocationStep, isAnswered, current, handleSelectCapital, handleNext]);

  if (!current) return null;

  const { country, options } = current;
  const facts = getCountryFacts(country);
  const locationWasCorrect =
    mode === 'location' && clickedCca3 !== null && clickedCca3 === country.cca3;
  const clickedCountry = clickedCca3 ? COUNTRY_BY_CCA3.get(clickedCca3) : undefined;

  // Map highlight logic
  const mapHighlightedCca3 = mode === 'capital' ? country.cca3 : undefined;
  const mapCorrectCca3 =
    mode === 'location' && clickedCca3 !== null
      ? country.cca3
      : (mode === 'capital' || isPinMode) && isAnswered
        ? country.cca3
        : undefined;
  const mapWrongCca3 =
    mode === 'location' && clickedCca3 !== null && clickedCca3 !== country.cca3
      ? clickedCca3
      : undefined;
  const pinFocusPoints = isPinMode ? options.map((o) => o.capitalCoords) : undefined;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6">
      {/* Top status bar */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            Вопрос {index + 1} из {questions.length}
          </span>
          <div className="flex items-center gap-4 font-medium">
            <span className="text-slate-600 dark:text-slate-300">
              Счёт: <strong className="text-slate-900 dark:text-white">{score}</strong>
            </span>
            <span className="text-amber-600 dark:text-amber-400">
              Серия: <strong>{streak}</strong> 🔥
            </span>
          </div>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Прогресс тренировки"
        >
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300 dark:bg-blue-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main layout: map + question panel */}
      <div className="grid flex-1 gap-4 lg:grid-cols-[1.45fr_1fr]">
        {/* Map */}
        <div className="h-[340px] sm:h-[420px] lg:h-[520px]">
          <WorldMap
            geoData={geoData}
            theme={theme}
            highlightedCca3={mapHighlightedCca3}
            correctCca3={mapCorrectCca3}
            wrongCca3={mapWrongCca3}
            interactive={isLocationStep}
            focusTarget={mode === 'capital' || clickedCca3 !== null}
            focusPoints={pinFocusPoints}
            capitalPinOptions={isPinMode ? options : undefined}
            selectedPinCca3={isPinMode ? selectedCapitalCca3 : undefined}
            correctPinCca3={isPinMode ? country.cca3 : undefined}
            onCountryClick={handleLocationClick}
            onCapitalPinClick={handleSelectCapital}
          />
        </div>

        {/* Question card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {mode === 'capital'
                ? 'Угадай столицу'
                : isPinMode
                  ? 'Точка столицы'
                  : 'Угадай расположение'}
            </div>

            <h2 className="mt-2 flex items-center gap-2.5 text-2xl font-bold text-slate-900 dark:text-white">
              {(mode === 'location' || isPinMode) && (
                <span aria-hidden="true" className="text-2xl">
                  {country.flag}
                </span>
              )}
              <span>{country.nameRu}</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {isLocationStep
                ? 'Найдите и нажмите на эту страну на карте.'
                : isPinMode
                  ? 'Нажмите на правильную точку столицы на карте (или выберите номер 1–4):'
                  : 'Выберите правильную столицу (клавиши 1–4):'}
            </p>

            {/* Feedback after map click in location mode */}
            {mode === 'location' && clickedCca3 !== null && (
              <div
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                  locationWasCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300'
                }`}
              >
                {locationWasCorrect
                  ? '✓ Верное расположение на карте!'
                  : `✗ Вы нажали: ${clickedCountry?.nameRu ?? 'другая территория'}. Правильная страна подсвечена зелёным.`}
              </div>
            )}

            {/* Capital options */}
            {!isLocationStep && (
              <div className="mt-5 grid gap-2.5" role="group" aria-label="Варианты столиц">
                {options.map((opt, i) => {
                  const isSelected = selectedCapitalCca3 === opt.cca3;
                  const isCorrect = opt.cca3 === country.cca3;
                  let btnStyle =
                    'border-slate-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-slate-800';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (isSelected) {
                      btnStyle =
                        'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      btnStyle =
                        'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                    }
                  }
                  return (
                    <button
                      key={opt.cca3}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectCapital(opt.cca3)}
                      aria-label={
                        isPinMode && !isAnswered
                          ? `Точка ${i + 1}`
                          : `Вариант ${i + 1}: ${opt.capitalRu}`
                      }
                      className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-default ${btnStyle}`}
                    >
                      <kbd className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                        {i + 1}
                      </kbd>
                      <span className="flex-1">
                        {isPinMode && !isAnswered ? `Точка ${i + 1}` : opt.capitalRu}
                      </span>
                      {isAnswered && isCorrect && (
                        <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400">
                          ✓
                        </span>
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <span aria-hidden="true" className="text-rose-600 dark:text-rose-400">
                          ✗
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Multi-capital note after answer */}
            {isAnswered && country.capitalNote && (
              <p className="mt-4 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                ℹ️ {country.capitalNote}
              </p>
            )}

            {/* Two facts after answer: worst & most famous */}
            {isAnswered && (
              <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                  <div className="mb-0.5 font-semibold">🤫 О чём обычно не рассказывают</div>
                  <p>{facts.worst}</p>
                </div>
                <div className="rounded-xl border border-blue-200/80 bg-blue-50/70 p-3 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
                  <div className="mb-0.5 font-semibold">⭐ Самый известный факт</div>
                  <p>{facts.famous}</p>
                </div>
              </div>
            )}
          </div>

          {/* Next button */}
          {isAnswered && (
            <button
              type="button"
              onClick={handleNext}
              className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {isLast ? 'Показать итоги' : 'Следующий вопрос →'}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
