interface DraftTextProps {
  value: string;
  tone?: 'light' | 'dark';
  className?: string;
}

const PLACEHOLDER_RE = /^\[PLACEHOLDER:\s*(.+?)\]$/i;

export function parsePlaceholder(value: string): { isPlaceholder: boolean; text: string } {
  const match = value.trim().match(PLACEHOLDER_RE);
  if (!match) return { isPlaceholder: false, text: value };
  return { isPlaceholder: true, text: match[1] };
}

/**
 * Keeps `[PLACEHOLDER: ...]` intact in `src/data/himatikaData.ts` while rendering
 * unverified fields as understated editorial draft notes instead of raw bracketed code.
 */
export function DraftText({ value, tone = 'light', className = '' }: DraftTextProps) {
  const parsed = parsePlaceholder(value);
  if (!parsed.isPlaceholder) {
    return <span className={className}>{value}</span>;
  }

  const toneClass =
    tone === 'dark'
      ? 'border-amber-300/45 text-slate-300/90'
      : 'border-slate-400/70 text-slate-500';

  return (
    <span
      title={`Data belum diisi di src/data/himatikaData.ts — ${value}`}
      className={`inline border-b border-dotted pb-0.5 italic ${toneClass} ${className}`}
    >
      {parsed.text}
    </span>
  );
}
