import { BookOpen } from 'lucide-react';

/**
 * Displays retrieved source references supplied by the backend (or mock UI label),
 * or an explicit insufficient-evidence note when no sources are returned.
 */
export default function SourceReference({
  sources = [],
  insufficientEvidence = false,
  isMock = false,
}) {
  if (insufficientEvidence || sources.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 bg-bg-canvas/70 px-3.5 py-2.5 text-xs text-text-secondary">
        <span className="font-semibold text-text-primary">Sources: </span>
        {insufficientEvidence
          ? 'Insufficient retrieved source evidence available for this clause.'
          : 'No external source references returned.'}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-bg-canvas/70 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
          <BookOpen className="h-3.5 w-3.5 text-secondary-blue" aria-hidden="true" />
          <span>Retrieved Source References</span>
        </div>
        {isMock && (
          <span className="rounded bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-text-secondary">
            Mock Fixture
          </span>
        )}
      </div>

      <ul className="mt-2 space-y-1.5">
        {sources.map((src) => (
          <li key={src.id || src.title} className="text-xs text-text-secondary">
            <span className="font-medium text-text-primary">{src.title}</span>
            {src.excerpt ? ` — ${src.excerpt}` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}
