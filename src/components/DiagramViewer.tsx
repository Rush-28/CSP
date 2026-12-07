import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface DiagramViewerProps {
  src: string;
  alt: string;
  caption: string;
}

export function DiagramViewer({ src, alt, caption }: DiagramViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  return (
    <>
      <figure className="my-6 print-avoid-break">
        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
          <div className="flex items-center justify-between gap-4 mb-3 no-print">
            <span className="text-xs font-medium text-slate-500">
              Architecture Diagram
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#142B4F] bg-[#F5F7FB] hover:bg-slate-200/70 rounded-lg border border-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Enlarge Diagram</span>
            </button>
          </div>

          {hasError ? (
            <div className="rounded-lg bg-[#F5F7FB] border border-slate-200 p-8 text-center text-sm text-slate-600">
              {caption}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded-lg overflow-hidden"
              aria-label={`Enlarge ${caption}`}
            >
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                className="w-full h-auto max-h-[540px] object-contain mx-auto rounded-lg"
              />
            </button>
          )}
        </div>
        <figcaption className="mt-2.5 text-center text-xs sm:text-sm italic text-slate-600">
          {caption}
        </figcaption>
      </figure>

      {isOpen && !hasError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-8 backdrop-blur-xs no-print"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full bg-white rounded-2xl p-4 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
              <p className="text-sm font-semibold text-[#142B4F] truncate">{caption}</p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close diagram preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto pt-4 flex-1 flex items-center justify-center">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
