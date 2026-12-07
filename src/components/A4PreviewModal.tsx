import React, { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { ResumeContent } from '../types/resume';
import { A4ResumeSheet } from './A4ResumeSheet';

interface A4PreviewModalProps {
  data: ResumeContent;
  onClose: () => void;
  onPrint: () => void;
}

const A4PreviewModalComponent: React.FC<A4PreviewModalProps> = ({
  data,
  onClose,
  onPrint,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="a4-preview-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="no-print fixed inset-0 m-0 flex h-dvh w-full max-h-none max-w-none flex-col bg-slate-900 p-0 text-white backdrop:bg-slate-900/75"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-slate-900 px-4 py-3 sm:px-6">
        <p id="a4-preview-title" className="text-xs text-slate-200 sm:text-sm">
          {data.ui.a4PreviewHint}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-300 px-3.5 py-1.5 text-xs font-medium text-slate-950 transition-colors hover:bg-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <Printer aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{data.ui.printNow}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{data.ui.closePreview}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8">
        <A4ResumeSheet data={data} isPreview />
      </div>
    </dialog>
  );
};

export default React.memo(A4PreviewModalComponent);
