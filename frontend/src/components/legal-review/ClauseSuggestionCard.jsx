import { Check, X } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import SourceReference from './SourceReference';

/**
 * Displays a proposed optional custom clause with explicit Accept / Reject actions.
 * Never auto-inserts into the document.
 */
export default function ClauseSuggestionCard({
  suggestion,
  onAccept,
  onReject,
}) {
  if (!suggestion) return null;

  return (
    <Card className="space-y-4 border-secondary-blue/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary-blue">
            Proposed Optional Clause
          </p>
          <h3 className="mt-0.5 text-base font-semibold text-text-primary">
            {suggestion.title}
          </h3>
        </div>
        {suggestion.isMock && (
          <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-[11px] font-medium text-warning">
            Mock Fixture (Backend AI not connected)
          </span>
        )}
      </div>

      <div className="rounded-lg border border-slate-200 bg-bg-canvas/70 p-4">
        <p className="text-xs font-semibold text-text-secondary">
          Proposed Clause Text
        </p>
        <p className="mt-1 text-sm leading-relaxed text-text-primary">
          {suggestion.text}
        </p>
      </div>

      <div className="space-y-1.5 text-xs text-text-secondary">
        <p>
          <span className="font-semibold text-text-primary">Explanation: </span>
          {suggestion.explanation}
        </p>
        <p>
          <span className="font-semibold text-text-primary">Limitations: </span>
          {suggestion.limitations}
        </p>
      </div>

      <SourceReference
        sources={suggestion.sources}
        isMock={suggestion.isMock}
      />

      <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={onReject}>
          <X className="h-4 w-4" aria-hidden="true" />
          <span>Reject Clause</span>
        </Button>
        <Button type="button" variant="primary" onClick={() => onAccept(suggestion)}>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Accept Clause</span>
        </Button>
      </div>
    </Card>
  );
}
