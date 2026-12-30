import { Bot, Loader2, Lock } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import LegalWarningCard from './LegalWarningCard';
import SourceReference from './SourceReference';

/**
 * Displays the selected clause's original text and handles the Explain Clause action.
 */
export default function ClauseExplanation({
  clause,
  isCustom = false,
  explanationResult,
  isLoading,
  onExplain,
}) {
  if (!clause) {
    return (
      <Card>
        <p className="text-sm text-text-secondary">
          Select a clause from the list to view its details.
        </p>
      </Card>
    );
  }

  return (
    <Card className="space-y-5">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-text-primary">
              {clause.title}
            </h2>
            {isCustom ? (
              <span className="rounded-full bg-secondary-blue/15 px-2.5 py-0.5 text-[11px] font-medium text-secondary-blue">
                Added by user
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Mandatory Template
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-text-secondary">
            Original clause summary (mandatory template clauses are preserved).
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={isLoading}
          onClick={() => onExplain(clause)}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Bot className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isLoading ? 'Explaining...' : 'Explain Clause'}</span>
        </Button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-bg-canvas/70 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
          Clause Text
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-text-primary">
          {clause.text}
        </p>
      </div>

      {explanationResult && (
        <div className="space-y-3 rounded-xl border border-secondary-blue/30 bg-secondary-blue/5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-navy">
              Clause Explanation (Max 3 Sentences)
            </span>
            {explanationResult.isMock && (
              <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-[11px] font-medium text-warning">
                Mock Fixture (Backend AI not connected)
              </span>
            )}
          </div>

          {explanationResult.insufficientEvidence ? (
            <LegalWarningCard
              variant="warning"
              title="Insufficient Evidence"
            >
              {explanationResult.explanation}
            </LegalWarningCard>
          ) : (
            <p className="text-sm leading-relaxed text-text-primary">
              {explanationResult.explanation}
            </p>
          )}

          <SourceReference
            sources={explanationResult.sources}
            insufficientEvidence={explanationResult.insufficientEvidence}
            isMock={explanationResult.isMock}
          />

          <p className="text-[11px] text-text-secondary">
            Informational summary only — not legal advice. Have a lawyer
            check this before use.
          </p>
        </div>
      )}
    </Card>
  );
}
