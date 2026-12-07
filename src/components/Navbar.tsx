import React from 'react';
import { Eye, Globe, Github, Moon, Sun } from 'lucide-react';
import { Language, UiLabels } from '../types/resume';

interface NavbarProps {
  lang: Language;
  darkMode: boolean;
  ui: UiLabels;
  onToggleLang: () => void;
  onToggleDark: () => void;
  onPreviewA4: () => void;
}

const NavbarComponent: React.FC<NavbarProps> = ({
  lang,
  darkMode,
  ui,
  onToggleLang,
  onToggleDark,
  onPreviewA4,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <a
            href="https://github.com/nguyenlequang1996"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mở GitHub của Nguyễn Lê Quang"
            className="inline-flex cursor-pointer items-center text-slate-700 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:text-slate-200 dark:hover:text-white dark:focus-visible:ring-offset-slate-950"
          >
            <Github aria-hidden="true" className="h-6 w-6" />
          </a>
        </div>

        <nav aria-label="Resume actions" className="flex w-full flex-wrap items-center justify-start gap-2 sm:ml-auto sm:w-auto sm:justify-end">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-700 dark:focus-visible:ring-offset-slate-950"
          >
            <Globe aria-hidden="true" className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" />
            <span>{lang === 'en' ? 'EN / VI' : 'VI / EN'}</span>
          </button>

          <button
            type="button"
            onClick={onPreviewA4}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-700 dark:focus-visible:ring-offset-slate-950 sm:inline-flex"
          >
            <Eye aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{ui.previewA4}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle color theme"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-700 dark:focus-visible:ring-offset-slate-950"
          >
            {darkMode ? <Sun aria-hidden="true" className="h-4 w-4 text-amber-400" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
          </button>

        </nav>
      </div>
    </header>
  );
};

export const Navbar = React.memo(NavbarComponent);
