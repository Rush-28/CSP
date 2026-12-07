import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

interface CopyButtonProps {
  label: string;
  getText: () => string;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}

export function CopyButton({
  label,
  getText,
  onNotify,
  variant = 'secondary',
  size = 'sm',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(getText());
    if (ok) {
      setCopied(true);
      onNotify('Copied Successfully!', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      onNotify('Clipboard access blocked. Please select and copy manually.', 'error');
    }
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-1.5 font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.98] no-print';

  const sizeStyles =
    size === 'md' ? 'px-4 py-2 text-sm min-h-[40px]' : 'px-3 py-1.5 text-xs min-h-[34px]';

  const variantStyles = copied
    ? 'bg-emerald-600 text-white border border-emerald-600 shadow-xs'
    : variant === 'primary'
      ? 'bg-[#2563EB] text-white border border-[#2563EB] hover:bg-[#1D4ED8] shadow-xs'
      : variant === 'ghost'
        ? 'bg-slate-100/80 text-slate-700 border border-slate-200 hover:bg-slate-200/70 hover:text-[#142B4F]'
        : 'bg-white text-[#142B4F] border border-slate-200 hover:border-[#2563EB]/40 hover:bg-[#F5F7FB]';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Copied!' : label}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
      <span>{copied ? 'Copied!' : label}</span>
    </button>
  );
}
