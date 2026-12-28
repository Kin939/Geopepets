import type { QuizMode, Stats } from '../types';
import { SESSION_LENGTH } from '../utils/quiz';

interface HomeScreenProps {
  mode: QuizMode;
  onModeChange: (mode: QuizMode) => void;
  onStart: () => void;
  stats: Stats;
  totalCountries: number;
}

export function HomeScreen({
  mode,
  onModeChange,
  onStart,
  stats,
  totalCountries,
}: HomeScreenProps) {
  const bestPct =
    stats.bestTotal > 0 ? Math.round((stats.bestScore / stats.bestTotal) * 100) : null;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14">
      <div className="text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-300">
          <span>Тренажёр к экзамену по географии</span>
          <span aria-hidden="true">·</span>
          <span>{totalCountries} стран</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Страны и столицы мира
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
          Интерактивная карта мира без внешних тайлов. Тренируйте знание столиц и
          расположение государств — сессия из {SESSION_LENGTH} вопросов с разбором ошибок.
        </p>
      </div>

      {/* Mode selector */}
      <div
        role="radiogroup"
        aria-label="Выберите режим игры"
        className="mt-10 grid gap-4 sm:grid-cols-3"
      >
        <button
          type="button"
          role="radio"
          aria-checked={mode === 'capital'}
          onClick={() => onModeChange('capital')}
          className={`group rounded-2xl border-2 p-6 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
            mode === 'capital'
              ? 'border-blue-600 bg-blue-50/70 shadow-sm dark:border-blue-500 dark:bg-blue-950/40'
              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl" aria-hidden="true">
              🏛️
            </span>
            <span
              className={`h-5 w-5 rounded-full border-2 transition ${
                mode === 'capital'
                  ? 'border-blue-600 bg-blue-600 shadow-inner dark:border-blue-400 dark:bg-blue-400'
                  : 'border-slate-300 dark:border-slate-600'
              }`}
            />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            Угадай столицу
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Страна подсвечивается на карте. Выберите её столицу из четырёх вариантов
            (можно нажимать клавиши <kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-xs font-semibold dark:bg-slate-800">1</kbd>–<kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-xs font-semibold dark:bg-slate-800">4</kbd>).
          </p>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={mode === 'location'}
          onClick={() => onModeChange('location')}
          className={`group rounded-2xl border-2 p-6 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
            mode === 'location'
              ? 'border-blue-600 bg-blue-50/70 shadow-sm dark:border-blue-500 dark:bg-blue-950/40'
              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl" aria-hidden="true">
              📍
            </span>
            <span
              className={`h-5 w-5 rounded-full border-2 transition ${
                mode === 'location'
                  ? 'border-blue-600 bg-blue-600 shadow-inner dark:border-blue-400 dark:bg-blue-400'
                  : 'border-slate-300 dark:border-slate-600'
              }`}
            />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            Угадай расположение
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Называется страна — найдите её и кликните на карте (с масштабированием и
            перетаскиванием), затем выберите правильную столицу.
          </p>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={mode === 'capital-pin'}
          onClick={() => onModeChange('capital-pin')}
          className={`group rounded-2xl border-2 p-6 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
            mode === 'capital-pin'
              ? 'border-blue-600 bg-blue-50/70 shadow-sm dark:border-blue-500 dark:bg-blue-950/40'
              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl" aria-hidden="true">
              🎯
            </span>
            <span
              className={`h-5 w-5 rounded-full border-2 transition ${
                mode === 'capital-pin'
                  ? 'border-blue-600 bg-blue-600 shadow-inner dark:border-blue-400 dark:bg-blue-400'
                  : 'border-slate-300 dark:border-slate-600'
              }`}
            />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            Точка столицы
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            На карте появляются 4 точки столиц (1–4). Выберите точку, соответствующую
            столице указанной страны.
          </p>
        </button>
      </div>

      {/* Start button */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus-visible:ring-offset-slate-950"
        >
          <span>Начать тренировку</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Local stats */}
      <div className="mt-10 grid grid-cols-2 gap-4 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Лучший результат
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {bestPct !== null ? `${stats.bestScore}/${stats.bestTotal} (${bestPct}%)` : '—'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Сыграно игр
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {stats.gamesPlayed}
          </div>
        </div>
      </div>

      {/* Short instructions */}
      <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Подсказка: в обоих режимах поддерживается выбор ответа клавишами 1–4. Для стран с
        несколькими столицами (ЮАР, Боливия, Нидерланды) даётся пояснение после ответа.
      </p>
    </main>
  );
}
