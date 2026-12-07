import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckSquare,
  Download,
  RotateCcw,
  Square,
} from 'lucide-react';
import { ActiveRoute, Practical } from '../types/practical';
import { downloadPracticalTxt } from '../utils/download';

interface ProgressTrackerViewProps {
  practicals: Practical[];
  completedIds: number[];
  bookmarkedIds: number[];
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onResetProgress: () => void;
  onNavigate: (route: ActiveRoute) => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

type FilterMode = 'all' | 'completed' | 'remaining' | 'bookmarked';

export function ProgressTrackerView({
  practicals,
  completedIds,
  bookmarkedIds,
  onToggleComplete,
  onToggleBookmark,
  onResetProgress,
  onNavigate,
  onNotify,
}: ProgressTrackerViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const total = practicals.length;
  const completedCount = completedIds.length;
  const remainingCount = total - completedCount;
  const percent = Math.round((completedCount / total) * 100);

  const filtered = useMemo(() => {
    switch (filter) {
      case 'completed':
        return practicals.filter((p) => completedIds.includes(p.id));
      case 'remaining':
        return practicals.filter((p) => !completedIds.includes(p.id));
      case 'bookmarked':
        return practicals.filter((p) => bookmarkedIds.includes(p.id));
      default:
        return practicals;
    }
  }, [practicals, completedIds, bookmarkedIds, filter]);

  const handleDownload = (id: number) => {
    const filename = downloadPracticalTxt(id);
    if (filename) {
      onNotify(`Downloaded ${filename}`, 'success');
    }
  };

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="hover:text-[#2563EB] transition-colors cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#142B4F]">Progress Tracker</span>
      </nav>

      {/* Summary Card */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142B4F] tracking-tight">
              Progress Tracker
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Track completed practicals and bookmarked experiments. Your progress is saved automatically in your browser.
            </p>
          </div>

          {completedCount > 0 && (
            <div className="shrink-0">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:text-rose-700 hover:border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer min-h-[38px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Progress</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      onNotify('Progress checklist cleared.', 'success');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-medium hover:bg-rose-700 transition-colors cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Animated Progress Bar */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-[#142B4F]">Overall Journal Completion</span>
            <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
              {completedCount} of {total} ({percent}%)
            </span>
          </div>
          <div
            className="w-full h-3 rounded-full bg-slate-200 overflow-hidden"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-[#2563EB] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#F5F7FB] border border-slate-200/80 p-4">
            <div className="text-xs text-slate-500">Total Practicals</div>
            <div className="mt-1 text-2xl font-bold text-[#142B4F] font-mono tabular-nums">
              {total}
            </div>
          </div>
          <div className="rounded-xl bg-[#F5F7FB] border border-slate-200/80 p-4">
            <div className="text-xs text-slate-500">Completed</div>
            <div className="mt-1 text-2xl font-bold text-emerald-700 font-mono tabular-nums">
              {completedCount}
            </div>
          </div>
          <div className="rounded-xl bg-[#F5F7FB] border border-slate-200/80 p-4">
            <div className="text-xs text-slate-500">Remaining</div>
            <div className="mt-1 text-2xl font-bold text-[#142B4F] font-mono tabular-nums">
              {remainingCount}
            </div>
          </div>
          <div className="rounded-xl bg-[#F5F7FB] border border-slate-200/80 p-4">
            <div className="text-xs text-slate-500">Bookmarked</div>
            <div className="mt-1 text-2xl font-bold text-amber-700 font-mono tabular-nums">
              {bookmarkedIds.length}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Checklist */}
      <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(
              [
                { id: 'all', label: `All (${total})` },
                { id: 'completed', label: `Completed (${completedCount})` },
                { id: 'remaining', label: `Remaining (${remainingCount})` },
                { id: 'bookmarked', label: `Bookmarked (${bookmarkedIds.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-[#142B4F] shadow-xs'
                    : 'text-slate-600 hover:text-[#142B4F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No practicals match this filter yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filtered.map((p) => {
              const isDone = completedIds.includes(p.id);
              const isSaved = bookmarkedIds.includes(p.id);

              return (
                <div
                  key={p.id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(p.id)}
                      aria-label={
                        isDone
                          ? `Mark Practical ${p.id} incomplete`
                          : `Mark Practical ${p.id} completed`
                      }
                      className={`mt-0.5 p-1 rounded-md transition-colors cursor-pointer shrink-0 ${
                        isDone
                          ? 'text-emerald-700 hover:bg-emerald-50'
                          : 'text-slate-400 hover:text-[#142B4F] hover:bg-slate-100'
                      }`}
                    >
                      {isDone ? (
                        <CheckSquare className="w-5 h-5" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                          {p.numberLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={isDone ? 'text-emerald-700 font-medium' : ''}>
                          {isDone ? 'Completed' : 'Remaining'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate({ type: 'practical', id: p.id })}
                        className="text-left block mt-0.5 cursor-pointer"
                      >
                        <h3 className="text-sm sm:text-base font-semibold text-[#142B4F] hover:text-[#2563EB] transition-colors">
                          {p.title}
                        </h3>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-9 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(p.id)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark practical'}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                        isSaved
                          ? 'text-amber-700 bg-amber-50 border-amber-200'
                          : 'text-slate-500 bg-white border-slate-200 hover:text-[#142B4F]'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownload(p.id)}
                      title={`Download ${p.txtFilename}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-[#142B4F] hover:bg-[#F5F7FB] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>TXT</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'practical', id: p.id })}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
