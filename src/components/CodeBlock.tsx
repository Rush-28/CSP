import { Fragment, ReactNode } from 'react';
import { Terminal, FileCode2 } from 'lucide-react';
import { CopyButton } from './CopyButton';

interface CodeBlockProps {
  title?: string;
  language: 'yaml' | 'json' | 'bash';
  code: string;
  note?: string;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

function renderYamlLine(line: string) {
  if (line.trim().startsWith('#')) {
    return <span className="text-slate-400 italic">{line}</span>;
  }

  const keyMatch = line.match(/^(\s*)(-\s+)?([A-Za-z0-9_.-]+)(:)(\s*)(.*)$/);
  if (keyMatch) {
    const [, indent, dash = '', key, colon, space, rest] = keyMatch;
    return (
      <>
        <span>{indent}</span>
        {dash && <span className="text-cyan-400">{dash}</span>}
        <span className="text-sky-300 font-medium">{key}</span>
        <span className="text-slate-400">{colon}</span>
        <span>{space}</span>
        {renderYamlValue(rest)}
      </>
    );
  }

  const listMatch = line.match(/^(\s*)(-\s+)(.+)$/);
  if (listMatch) {
    const [, indent, dash, rest] = listMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="text-cyan-400">{dash}</span>
        {renderYamlValue(rest)}
      </>
    );
  }

  return <span className="text-slate-200">{line}</span>;
}

function renderYamlValue(val: string) {
  if (!val) return null;
  if (val.startsWith('!')) {
    const parts = val.split(' ');
    return (
      <>
        <span className="text-amber-300">{parts[0]}</span>
        {parts.length > 1 && <span className="text-emerald-300"> {parts.slice(1).join(' ')}</span>}
      </>
    );
  }
  if (/^['"].*['"]$/.test(val)) {
    return <span className="text-emerald-300">{val}</span>;
  }
  if (/^\d+$/.test(val)) {
    return <span className="text-amber-300">{val}</span>;
  }
  return <span className="text-slate-100">{val}</span>;
}

function renderJsonLine(line: string) {
  const tokenRegex = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|\b\d+(?:\.\d+)?\b/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={`t-${idx++}`}>{line.slice(lastIndex, match.index)}</Fragment>
      );
    }

    if (match[1] && match[2]) {
      parts.push(
        <span key={`k-${idx++}`} className="text-sky-300 font-medium">
          {match[1]}
        </span>
      );
      parts.push(
        <span key={`c-${idx++}`} className="text-slate-400">
          {match[2]}
        </span>
      );
    } else if (match[1]) {
      parts.push(
        <span key={`s-${idx++}`} className="text-emerald-300">
          {match[1]}
        </span>
      );
    } else if (match[3]) {
      parts.push(
        <span key={`b-${idx++}`} className="text-amber-300">
          {match[3]}
        </span>
      );
    } else {
      parts.push(
        <span key={`n-${idx++}`} className="text-amber-300">
          {match[0]}
        </span>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(<Fragment key={`end-${idx}`}>{line.slice(lastIndex)}</Fragment>);
  }

  return parts.length > 0 ? parts : line;
}

function renderBashLine(line: string) {
  if (line.trim().startsWith('#')) {
    return <span className="text-slate-400 italic">{line}</span>;
  }
  return <span className="text-cyan-200">{line}</span>;
}

export function CodeBlock({ title, language, code, note, onNotify }: CodeBlockProps) {
  const lines = code.split('\n');
  const langLabel = language.toUpperCase();

  return (
    <div className="my-4 print-avoid-break">
      <div className="rounded-xl border border-slate-800 bg-[#0F172A] text-slate-100 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#162238] border-b border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            {language === 'bash' ? (
              <Terminal className="w-4 h-4 text-[#06B6D4] shrink-0" />
            ) : (
              <FileCode2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
            )}
            <span className="text-xs font-mono font-medium text-slate-200 truncate">
              {title || `${langLabel} Configuration`}
            </span>
            <span className="text-xs font-mono text-slate-400 shrink-0">· {langLabel}</span>
          </div>
          <CopyButton
            label={`Copy ${langLabel}`}
            getText={() => code}
            onNotify={onNotify}
            variant="secondary"
            size="sm"
            className="!bg-slate-800 !text-slate-100 !border-slate-700 hover:!bg-slate-700"
          />
        </div>

        <div className="overflow-x-auto p-4">
          <pre className="text-xs sm:text-[13px] leading-relaxed font-mono m-0">
            <code>
              {lines.map((line, idx) => (
                <div key={idx} className="table-row">
                  <span className="table-cell select-none pr-4 text-right text-slate-500 tabular-nums w-8">
                    {idx + 1}
                  </span>
                  <span className="table-cell whitespace-pre">
                    {language === 'yaml'
                      ? renderYamlLine(line)
                      : language === 'json'
                        ? renderJsonLine(line)
                        : renderBashLine(line)}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>

      {note && (
        <p className="mt-2.5 text-sm italic text-slate-600 leading-relaxed">{note}</p>
      )}
    </div>
  );
}
