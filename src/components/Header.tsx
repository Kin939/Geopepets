import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onGoHome?: () => void;
  showHomeButton?: boolean;
}

export function Header({ theme, onToggleTheme, onGoHome, showHomeButton }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          {showHomeButton && onGoHome ? (
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Вернуться на главную"
              className="flex items-center gap-2 rounded-lg px-2 py-1 text-left transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true" className="text-xl">🌍</span>
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-lg">
                Страны и столицы мира
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-2 px-1 py-1">
              <span aria-hidden="true" className="text-xl">🌍</span>
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-lg">
                Страны и столицы мира
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <span aria-hidden="true" className="text-base">
            {theme === 'dark' ? '☀️' : '🌙'}
          </span>
        </button>
      </div>
    </header>
  );
}
