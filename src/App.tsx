import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { RESUME_DATA } from './data/resumeData';
import { Language } from './types/resume';
import { Navbar } from './components/Navbar';
import { ModernPortfolio } from './components/ModernPortfolio';
import { A4ResumeSheet } from './components/A4ResumeSheet';

const A4PreviewModal = React.lazy(() => import('./components/A4PreviewModal'));

export function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [systemDarkMode, setSystemDarkMode] = useState<boolean>(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  );
  const [themeMode, setThemeMode] = useState<'system' | 'light' | 'dark'>('system');
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const titleResetTimerRef = useRef<number | null>(null);

  const resume = RESUME_DATA[lang];
  const darkMode = themeMode === 'system' ? systemDarkMode : themeMode === 'dark';

  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const handleColorSchemeChange = (event: MediaQueryListEvent) => {
      setSystemDarkMode(event.matches);
    };

    colorScheme.addEventListener('change', handleColorSchemeChange);
    return () => colorScheme.removeEventListener('change', handleColorSchemeChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.lang = lang;
  }, [darkMode, lang]);

  useEffect(() => {
    return () => {
      if (titleResetTimerRef.current !== null) {
        window.clearTimeout(titleResetTimerRef.current);
      }
    };
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'vi' : 'en'));
  }, []);

  const handleCycleTheme = useCallback(() => {
    setThemeMode((current) => {
      if (current === 'system') return systemDarkMode ? 'light' : 'dark';
      if (current === 'light') return 'dark';
      return 'system';
    });
  }, [systemDarkMode]);

  const handleOpenPreview = useCallback(() => {
    setPreviewOpen(true);
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewOpen(false);
  }, []);

  const handleDownloadPdf = useCallback(() => {
    const previousTitle = document.title;
    document.title = `CV_NguyenLeQuang_${lang.toUpperCase()}`;

    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };

    window.addEventListener('afterprint', restoreTitle);
    window.print();

    if (titleResetTimerRef.current !== null) {
      window.clearTimeout(titleResetTimerRef.current);
    }
    titleResetTimerRef.current = window.setTimeout(restoreTitle, 1000);
  }, [lang]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        name={resume.name}
        lang={lang}
        darkMode={darkMode}
        ui={resume.ui}
        onToggleLang={handleToggleLang}
        onToggleDark={handleCycleTheme}
        onPreviewA4={handleOpenPreview}
        onDownloadPdf={handleDownloadPdf}
      />

      <ModernPortfolio data={resume} />

      <footer className="no-print mt-12 border-t border-slate-200 bg-slate-900 px-4 py-8 text-slate-200 sm:px-6 dark:border-slate-800">
        <p className="mx-auto max-w-6xl text-sm font-medium">
          {resume.name} <span aria-hidden="true" className="text-slate-400">/</span> {resume.roleTitle}
        </p>
      </footer>

      <A4ResumeSheet data={resume} />

      {previewOpen && (
        <Suspense fallback={null}>
          <A4PreviewModal
            data={resume}
            onClose={handleClosePreview}
            onPrint={handleDownloadPdf}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
