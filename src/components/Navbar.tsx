import React from 'react';
import { Download, Eye, Globe, Moon, Sun } from 'lucide-react';
import { Language, UiLabels } from '../types/resume';

interface NavbarProps {
  name: string;
  lang: Language;
  darkMode: boolean;
  ui: UiLabels;
  onToggleLang: () => void;
  onToggleDark: () => void;
  onPreviewA4: () => void;
  onDownloadPdf: () => void;
}

const NavbarComponent: React.FC<NavbarProps> = ({
  name,
  lang,
  darkMode,
  ui,
  onToggleLang,
  onToggleDark,
  onPreviewA4,
  onDownloadPdf,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
            {name}
          </span>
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
            onClick={onToggleDark}
            aria-label="Toggle color theme"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-700 dark:focus-visible:ring-offset-slate-950"
          >
            {darkMode ? <Sun aria-hidden="true" className="h-4 w-4 text-amber-400" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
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
            onClick={onDownloadPdf}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 active:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:bg-teal-300 dark:text-slate-950 dark:hover:bg-teal-200 dark:active:bg-teal-400 dark:focus-visible:ring-offset-slate-950"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{ui.downloadPdf}</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export const Navbar = React.memo(NavbarComponent);
