import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckSquare,
  Search,
  Square,
  X,
} from 'lucide-react';
import { ActiveRoute, Practical } from '../types/practical';
import { serializePractical } from '../utils/textSerializer';

interface HomeViewProps {
  practicals: Practical[];
  completedIds: number[];
  bookmarkedIds: number[];
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onNavigate: (route: ActiveRoute) => void;
}

export function HomeView({
  practicals,
  completedIds,
  bookmarkedIds,
  onToggleComplete,
  onToggleBookmark,
  onNavigate,
}: HomeViewProps) {
  const [query, setQuery] = useState('');

  const totalCount = practicals.length;
  const completedCount = completedIds.length;
  const remainingCount = totalCount - completedCount;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const nextUncompleted =
    practicals.find((p) => !completedIds.includes(p.id)) ?? practicals[0];

  const filteredPracticals = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return practicals;

    return practicals.filter((p) => {
      if (p.title.toLowerCase().includes(trimmed)) return true;
      if (p.numberLabel.toLowerCase().includes(trimmed)) return true;
      if (p.shortDescription.toLowerCase().includes(trimmed)) return true;
      if (p.keywords.some((k) => k.toLowerCase().includes(trimmed))) return true;
      return serializePractical(p).toLowerCase().includes(trimmed);
    });
  }, [practicals, query]);

  return (
    <div className="space-y-8">
      {/* Hero & Progress Overview */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#142B4F] text-balance leading-tight">
              Cloud Computing Practical Journal
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              An Interactive Collection of Cloud Computing Experiments and Activities
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ type: 'practical', id: nextUncompleted.id })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer min-h-[42px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'all' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5F7FB] text-[#142B4F] border border-slate-200 text-sm font-medium hover:bg-slate-200/70 transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
              >
                <span>Browse All Practicals</span>
              </button>
            </div>
          </div>

          {/* Progress Overview Panel */}
          <div className="lg:col-span-5 rounded-xl bg-[#F5F7FB] border border-slate-200/90 p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-sm font-semibold text-[#142B4F]">Progress Overview</h2>
              <span className="font-mono text-lg font-semibold text-[#2563EB] tabular-nums">
                {progressPercent}%
              </span>
            </div>

            <div
              className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Practical journal completion progress"
            >
              <div
                className="h-full bg-[#2563EB] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-white rounded-lg border border-slate-200/80 p-3">
                <div className="text-xs text-slate-500">Total Practicals</div>
                <div className="mt-1 text-xl font-semibold text-[#142B4F] font-mono tabular-nums">
                  {totalCount}
                </div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200/80 p-3">
                <div className="text-xs text-slate-500">Completed</div>
                <div className="mt-1 text-xl font-semibold text-emerald-700 font-mono tabular-nums">
                  {completedCount}
                </div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200/80 p-3">
                <div className="text-xs text-slate-500">Remaining</div>
                <div className="mt-1 text-xl font-semibold text-[#142B4F] font-mono tabular-nums">
                  {remainingCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar & Practical Directory Header */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[#142B4F]">
              All Practical Experiments
            </h2>
            <p className="text-sm text-slate-500 mt-0.5 tabular-nums">
              Showing {filteredPracticals.length} of {totalCount} practicals in manual sequence
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, AWS service, keyword..."
              aria-label="Search practicals by title or keywords"
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Practical Cards Grid */}
        {filteredPracticals.length === 0 ? (
          <div className="rounded-xl bg-white border border-slate-200 p-10 text-center space-y-3">
            <p className="text-base font-medium text-[#142B4F]">
              No practicals matched &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-slate-500">
              Try searching for terms like EC2, CloudFormation, IAM, FinOps, Multi-AZ, or Azure.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPracticals.map((practical) => {
              const isCompleted = completedIds.includes(practical.id);
              const isBookmarked = bookmarkedIds.includes(practical.id);

              return (
                <article
                  key={practical.id}
                  className="group rounded-xl bg-white border border-slate-200 hover:border-[#2563EB]/50 hover:shadow-md transition-all duration-150 flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                          {String(practical.id).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{practical.numberLabel}</span>
                        {isCompleted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 font-medium">Completed</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(practical.id)}
                          aria-label={
                            isBookmarked
                              ? `Remove bookmark from Practical ${practical.id}`
                              : `Bookmark Practical ${practical.id}`
                          }
                          title={isBookmarked ? 'Bookmarked' : 'Bookmark practical'}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isBookmarked
                              ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Bookmark
                            className="w-4 h-4"
                            fill={isBookmarked ? 'currentColor' : 'none'}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleComplete(practical.id)}
                          aria-label={
                            isCompleted
                              ? `Mark Practical ${practical.id} as incomplete`
                              : `Mark Practical ${practical.id} as completed`
                          }
                          title={isCompleted ? 'Completed' : 'Mark as completed'}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isCompleted
                              ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckSquare className="w-4 h-4" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'practical', id: practical.id })
                      }
                      className="text-left block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded"
                    >
                      <h3 className="text-base font-semibold text-[#142B4F] group-hover:text-[#2563EB] transition-colors leading-snug">
                        {practical.title}
                      </h3>
                    </button>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {practical.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-400 font-mono truncate">
                      {practical.sections.length} sections
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'practical', id: practical.id })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#142B4F] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Practical</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
