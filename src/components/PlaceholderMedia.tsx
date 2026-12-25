import { DraftText } from './DraftText';

interface PlaceholderMediaProps {
  label: string;
  aspectClass?: string;
  tone?: 'light' | 'dark';
}

export function PlaceholderMedia({
  label,
  aspectClass = 'aspect-[16/10]',
  tone = 'light',
}: PlaceholderMediaProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-sm border p-5 ${aspectClass} ${
        isDark
          ? 'border-white/15 bg-[#0c2242] text-slate-300'
          : 'border-slate-900/15 bg-[#eef2f6] text-slate-600'
      }`}
    >
      {/* Subtle architectural corner marks */}
      <div className="flex items-center justify-between text-[11px] font-medium opacity-60">
        <span>Arsip Visual HIMATIKA UTY</span>
        <span aria-hidden="true">+</span>
      </div>

      <div
        aria-hidden="true"
        className={`my-auto h-px w-12 ${isDark ? 'bg-white/20' : 'bg-slate-900/20'}`}
      />

      <div className="text-xs leading-relaxed">
        <DraftText value={label} tone={tone} />
      </div>
    </div>
  );
}
