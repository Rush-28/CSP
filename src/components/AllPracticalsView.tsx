import { useMemo, useState } from 'react';
import {
  Archive,
  ArrowUpRight,
  CheckSquare,
  Download,
  Printer,
  Search,
  Square,
  X,
} from 'lucide-react';
import { ActiveRoute, Practical } from '../types/practical';
import { downloadAllPracticalsZip, downloadPracticalTxt } from '../utils/download';
import { serializeAllPracticals, serializePractical, serializeSection } from '../utils/textSerializer';
import { CopyButton } from './CopyButton';
import { renderContentBlock } from './PracticalView';

interface AllPracticalsViewProps {
  practicals: Practical[];
  completedIds: number[];
  onToggleComplete: (id: number) => void;
  onNavigate: (route: ActiveRoute) => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

export function AllPracticalsView({
  practicals,
  completedIds,
  onToggleComplete,
  onNavigate,
  onNotify,
}: AllPracticalsViewProps) {
  const [query, setQuery] = useState('');
  const [isZipping, setIsZipping] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return practicals;
    return practicals.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.numberLabel.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q)) ||
        serializePractical(p).toLowerCase().includes(q)
    );
  }, [practicals, query]);

  const handleDownloadAllZip = async () => {
    if (isZipping) return;
    setIsZipping(true);
    try {
      const filename = await downloadAllPracticalsZip(practicals);
      onNotify(`Downloaded ${filename}`, 'success');
    } catch {
      onNotify('Could not build ZIP archive. Try individual TXT downloads.', 'error');
    } finally {
      setIsZipping(false);
    }
  };

  const handleDownloadSingle = (id: number) => {
    const filename = downloadPracticalTxt(id);
    if (filename) {
      onNotify(`Downloaded ${filename}`, 'success');
    }
  };

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 no-print">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="hover:text-[#2563EB] transition-colors cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#142B4F]">All Practicals</span>
      </nav>

      {/* Header & Global Export Actions */}
      <header className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 no-print">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142B4F] tracking-tight">
              All Practicals Compendium
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Complete sequential view of all 11 cloud computing practicals with bulk copy, print, and ZIP export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <CopyButton
              label="Copy All Practicals"
              getText={() => serializeAllPracticals(practicals)}
              onNotify={onNotify}
              variant="primary"
              size="md"
            />
            <button
              type="button"
              onClick={handleDownloadAllZip}
              disabled={isZipping}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#142B4F] text-white text-sm font-medium hover:bg-[#1e3f73] disabled:opacity-60 transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
            >
              <Archive className="w-4 h-4 shrink-0" />
              <span>{isZipping ? 'Preparing ZIP...' : 'Download All Practicals'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white text-[#142B4F] border border-slate-200 text-sm font-medium hover:bg-[#F5F7FB] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Print All Practicals</span>
            </button>
          </div>
        </div>

        {/* Quick Jump & Filter */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {practicals.map((p) => (
              <a
                key={p.id}
                href={`#all-practical-${p.id}`}
                className="px-2.5 py-1 rounded-md bg-[#F5F7FB] border border-slate-200 text-xs font-mono font-medium text-[#142B4F] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors tabular-nums"
              >
                P{String(p.id).padStart(2, '0')}
              </a>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter practicals..."
              aria-label="Filter all practicals"
              className="w-full pl-9 pr-8 py-2 bg-[#F5F7FB] border border-slate-200 rounded-lg text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Practicals Stream */}
      {filtered.length === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200 p-10 text-center space-y-3">
          <p className="text-base font-medium text-[#142B4F]">
            No practicals matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] cursor-pointer"
          >
            Show All 11 Practicals
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filtered.map((practical, index) => {
            const isDone = completedIds.includes(practical.id);

            return (
              <article
                key={practical.id}
                id={`all-practical-${practical.id}`}
                className={`rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs scroll-mt-20 ${
                  index > 0 ? 'print-break-before' : ''
                }`}
              >
                <div className="p-6 sm:p-7 bg-[#F8FAFC] border-b border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#2563EB]">
                        {practical.numberLabel}
                      </span>
                      {isDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 font-medium">Completed</span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 no-print">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(practical.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {isDone ? (
                          <CheckSquare className="w-3.5 h-3.5" />
                        ) : (
                          <Square className="w-3.5 h-3.5" />
                        )}
                        <span>{isDone ? 'Completed' : 'Mark Done'}</span>
                      </button>

                      <CopyButton
                        label="Copy Entire Practical"
                        getText={() => serializePractical(practical)}
                        onNotify={onNotify}
                        variant="secondary"
                        size="sm"
                      />

                      <button
                        type="button"
                        onClick={() => handleDownloadSingle(practical.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#142B4F] text-white text-xs font-medium hover:bg-[#1e3f73] transition-colors cursor-pointer min-h-[34px] whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download as TXT</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ type: 'practical', id: practical.id })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#2563EB] border border-slate-200 text-xs font-medium hover:border-[#2563EB]/40 transition-colors cursor-pointer min-h-[34px] whitespace-nowrap"
                      >
                        <span>Open View</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#142B4F] leading-snug">
                      {practical.title}
                    </h2>
                    {practical.manualSubtitle && (
                      <p className="mt-1 text-sm text-slate-600">
                        {practical.manualSubtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-6 sm:p-7 divide-y divide-slate-200/80 space-y-6">
                  {practical.sections.map((section) => (
                    <div key={section.id} className="pt-6 first:pt-0 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-base sm:text-lg font-semibold text-[#142B4F]">
                          {section.title}
                        </h3>
                        <CopyButton
                          label={section.copyLabel}
                          getText={() => serializeSection(section)}
                          onNotify={onNotify}
                          variant="ghost"
                          size="sm"
                        />
                      </div>
                      <div className="space-y-3">
                        {section.blocks.map((block, bIdx) =>
                          renderContentBlock(block, `${section.id}-${bIdx}`, onNotify)
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
