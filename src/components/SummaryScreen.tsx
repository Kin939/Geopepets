import type { QuestionResult, QuizMode } from '../types';

interface SummaryScreenProps {
  mode: QuizMode;
  results: QuestionResult[];
  onRestart: () => void;
  onRetryErrors: () => void;
  onGoHome: () => void;
}

export function SummaryScreen({
  mode,
  results,
  onRestart,
  onRetryErrors,
  onGoHome,
}: SummaryScreenProps) {
  const total = results.length;
  const correctCount = results.filter((r) =>
    mode === 'location' ? r.capitalCorrect && r.locationCorrect : r.capitalCorrect
  ).length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const errors = results.filter((r) =>
    mode === 'location' ? !(r.capitalCorrect && r.locationCorrect) : !r.capitalCorrect
  );

  const verdict =
    accuracy === 100
      ? 'Идеальный результат!'
      : accuracy >= 80
        ? 'Отличная работа!'
        : accuracy >= 60
          ? 'Хороший результат, есть что повторить.'
          : 'Хорошая тренировка! Попробуйте повторить ошибки.';

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Итоги сессии
        </div>
        <div className="mt-2 text-5xl font-extrabold text-blue-600 dark:text-blue-400">
          {accuracy}%
        </div>
        <div className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
          {correctCount} из {total} верно
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{verdict}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Пройти ещё раз
          </button>
          {errors.length > 0 && (
            <button
              type="button"
              onClick={onRetryErrors}
              className="rounded-xl border border-amber-300 bg-amber-50 px-5 py-2.5 text-sm font-semibold text-amber-900 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/50"
            >
              Повторить только ошибки ({errors.length})
            </button>
          )}
          <button
            type="button"
            onClick={onGoHome}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            На главную
          </button>
        </div>
      </div>

      {errors.length > 0 && (
        <section className="mt-8" aria-label="Список ошибок">
          <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
            Ошибки ({errors.length})
          </h2>
          <ul className="space-y-2.5">
            {errors.map((err) => {
              const { country } = err.question;
              const chosenCap = err.question.options.find(
                (o) => o.cca3 === err.selectedCapitalCca3
              );
              return (
                <li
                  key={country.cca3}
                  className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                      <span aria-hidden="true" className="text-lg">
                        {country.flag}
                      </span>
                      <span>{country.nameRu}</span>
                    </div>
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      Столица: {country.capitalRu}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                    {mode === 'location' && err.locationCorrect === false && (
                      <span className="text-rose-600 dark:text-rose-400">
                        ✗ Неверное расположение на карте
                      </span>
                    )}
                    {!err.capitalCorrect && (
                      <span className="text-rose-600 dark:text-rose-400">
                        ✗ Выбрана столица: {chosenCap?.capitalRu ?? '—'}
                      </span>
                    )}
                  </div>
                  {country.capitalNote && (
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {country.capitalNote}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </main>
  );
}
