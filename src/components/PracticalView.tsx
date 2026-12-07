import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Download,
  Printer,
  Square,
} from 'lucide-react';
import { ActiveRoute, ContentBlock, Practical } from '../types/practical';
import { downloadPracticalTxt } from '../utils/download';
import { serializePractical, serializeSection } from '../utils/textSerializer';
import { CodeBlock } from './CodeBlock';
import { CopyButton } from './CopyButton';
import { DataTable } from './DataTable';
import { DiagramViewer } from './DiagramViewer';

interface PracticalViewProps {
  practical: Practical;
  totalPracticals: number;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onNavigate: (route: ActiveRoute) => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

export function renderContentBlock(
  block: ContentBlock,
  key: string | number,
  onNotify: (message: string, variant?: 'success' | 'error') => void
) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={key} className="text-[15px] sm:text-base text-[#1E293B] leading-relaxed">
          {block.leadLabel && (
            <strong className="font-semibold text-[#142B4F]">{block.leadLabel}: </strong>
          )}
          {block.text}
        </p>
      );

    case 'subheading':
      return (
        <h3
          key={key}
          className="text-base sm:text-lg font-semibold text-[#142B4F] pt-3 first:pt-0"
        >
          {block.text}
        </h3>
      );

    case 'numberedSteps': {
      const isStep = block.labelStyle !== 'number';
      return (
        <ol key={key} className="space-y-3 my-2">
          {block.items.map((item, idx) => (
            <li key={idx} className="space-y-2">
              <div className="flex items-start gap-3 text-[15px] sm:text-base text-[#1E293B] leading-relaxed">
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#142B4F] bg-[#F5F7FB] border border-slate-200 rounded-md px-2.5 py-0.5 tabular-nums shrink-0 mt-0.5 whitespace-nowrap">
                  {isStep ? `Step ${item.num}` : `${item.num}.`}
                </span>
                <span className="flex-1">{item.text}</span>
              </div>
              {item.command && (
                <div className={isStep ? 'pl-16 sm:pl-[76px]' : 'pl-9'}>
                  <CodeBlock
                    title={`Command (${isStep ? `Step ${item.num}` : item.num})`}
                    language="bash"
                    code={item.command}
                    onNotify={onNotify}
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      );
    }

    case 'bullets':
      return (
        <ul key={key} className="space-y-2.5 pl-5 list-disc marker:text-[#2563EB] my-2">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="text-[15px] sm:text-base text-[#1E293B] leading-relaxed pl-1"
            >
              {item.lead && (
                <strong className="font-semibold text-[#142B4F]">{item.lead}: </strong>
              )}
              {item.text}
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <DataTable
          key={key}
          title={block.title}
          headers={block.headers}
          rows={block.rows}
          footerNote={block.footerNote}
        />
      );

    case 'code':
      return (
        <CodeBlock
          key={key}
          title={block.title}
          language={block.language}
          code={block.code}
          note={block.note}
          onNotify={onNotify}
        />
      );

    case 'image':
      return (
        <DiagramViewer
          key={key}
          src={block.src}
          alt={block.alt}
          caption={block.caption}
        />
      );

    case 'qa':
      return (
        <div key={key} className="space-y-4 my-2">
          {block.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#F5F7FB] border border-slate-200/80 p-4 space-y-2 print-avoid-break"
            >
              <div className="flex items-start gap-2.5 text-[15px] sm:text-base font-semibold text-[#142B4F] leading-snug">
                <span className="font-mono text-sm text-[#2563EB] tabular-nums shrink-0">
                  {item.num ? `${item.num}.` : '•'}
                </span>
                <span>{item.question}</span>
              </div>

              {item.answer && (
                <p className="text-[15px] text-[#1E293B] leading-relaxed pl-6">
                  {item.answer}
                </p>
              )}

              {item.bullets && (
                <ul className="space-y-2 pl-10 list-disc marker:text-[#06B6D4]">
                  {item.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="text-[15px] text-[#1E293B] leading-relaxed">
                      {b.lead && (
                        <strong className="font-semibold text-[#142B4F]">
                          {b.lead}:{' '}
                        </strong>
                      )}
                      {b.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      );

    case 'note':
      return (
        <p
          key={key}
          className={`text-sm text-slate-600 leading-relaxed ${
            block.italic ? 'italic' : ''
          }`}
        >
          {block.text}
        </p>
      );
  }
}

export function PracticalView({
  practical,
  totalPracticals,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onNavigate,
  onNotify,
}: PracticalViewProps) {
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setCollapsedSections({});
  }, [practical.id]);

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const allCollapsed =
    practical.sections.length > 0 &&
    practical.sections.every((s) => collapsedSections[s.id]);

  const toggleAllSections = () => {
    if (allCollapsed) {
      setCollapsedSections({});
    } else {
      const next: Record<string, boolean> = {};
      for (const s of practical.sections) {
        next[s.id] = true;
      }
      setCollapsedSections(next);
    }
  };

  const handleDownloadTxt = () => {
    const filename = downloadPracticalTxt(practical.id);
    if (filename) {
      onNotify(`Downloaded ${filename}`, 'success');
    } else {
      onNotify('Unable to generate text file download.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 no-print">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="hover:text-[#2563EB] transition-colors cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#142B4F] truncate">
          Practical {practical.id}
        </span>
      </nav>

      {/* Practical Header Card */}
      <header className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
              {practical.numberLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {practical.id} of {totalPracticals}
            </span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-medium">Completed</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => onToggleComplete(practical.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer min-h-[34px] whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-[#F5F7FB] text-[#142B4F] border-slate-200 hover:bg-slate-200/70'
              }`}
            >
              {isCompleted ? (
                <CheckSquare className="w-3.5 h-3.5" />
              ) : (
                <Square className="w-3.5 h-3.5" />
              )}
              <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(practical.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark practical'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer min-h-[34px] whitespace-nowrap ${
                isBookmarked
                  ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                  : 'bg-[#F5F7FB] text-[#142B4F] border-slate-200 hover:bg-slate-200/70'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={isBookmarked ? 'currentColor' : 'none'}
              />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142B4F] tracking-tight leading-snug text-balance">
            {practical.title}
          </h1>
          {practical.manualSubtitle && (
            <p className="text-sm text-slate-600">{practical.manualSubtitle}</p>
          )}
        </div>

        {/* Mandatory Prominent Action Bar */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex flex-wrap items-center gap-2.5">
            <CopyButton
              label="Copy Entire Practical"
              getText={() => serializePractical(practical)}
              onNotify={onNotify}
              variant="primary"
              size="md"
            />
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#142B4F] text-white text-sm font-medium hover:bg-[#1e3f73] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B4F] active:scale-[0.98]"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download as TXT</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-white text-[#142B4F] border border-slate-200 text-sm font-medium hover:bg-[#F5F7FB] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Print</span>
            </button>
          </div>

          <button
            type="button"
            onClick={toggleAllSections}
            className="text-xs font-medium text-slate-600 hover:text-[#2563EB] transition-colors cursor-pointer whitespace-nowrap py-1"
          >
            {allCollapsed ? 'Expand All Sections' : 'Collapse All Sections'}
          </button>
        </div>
      </header>

      {/* Ordered Practical Sections */}
      <div className="space-y-4">
        {practical.sections.map((section) => {
          const isCollapsed = !!collapsedSections[section.id];

          return (
            <section
              key={section.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[#F8FAFC] border-b border-slate-200/80">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={!isCollapsed}
                  className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded"
                >
                  <span className="p-1 rounded-md text-slate-500 hover:text-[#142B4F] no-print">
                    {isCollapsed ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronUp className="w-4 h-4" />
                    )}
                  </span>
                  <h2 className="text-base sm:text-lg font-semibold text-[#142B4F] truncate">
                    {section.title}
                  </h2>
                </button>

                <CopyButton
                  label={section.copyLabel}
                  getText={() => serializeSection(section)}
                  onNotify={onNotify}
                  variant="secondary"
                  size="sm"
                />
              </div>

              {!isCollapsed && (
                <div className="p-5 sm:p-6 space-y-4">
                  {section.blocks.map((block, bIdx) =>
                    renderContentBlock(block, `${section.id}-${bIdx}`, onNotify)
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Previous / Next Navigation */}
      <footer className="pt-2 flex items-center justify-between gap-4 no-print">
        {practical.id > 1 ? (
          <button
            type="button"
            onClick={() => onNavigate({ type: 'practical', id: practical.id - 1 })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-[#142B4F] hover:border-[#2563EB]/50 hover:text-[#2563EB] transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Previous: Practical {practical.id - 1}</span>
          </button>
        ) : (
          <div />
        )}

        {practical.id < totalPracticals ? (
          <button
            type="button"
            onClick={() => onNavigate({ type: 'practical', id: practical.id + 1 })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Next: Practical {practical.id + 1}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate({ type: 'progress' })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#142B4F] text-white text-sm font-medium hover:bg-[#1e3f73] transition-colors cursor-pointer min-h-[44px]"
          >
            <span>View Progress Tracker</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        )}
      </footer>
    </div>
  );
}
