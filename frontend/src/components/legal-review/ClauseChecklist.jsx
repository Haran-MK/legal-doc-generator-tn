import { CheckCircle2, Lock, PlusCircle } from 'lucide-react';
import Card from '../ui/Card';

/**
 * Displays required template clause categories and optional user-accepted custom clauses,
 * clearly distinguishing mandatory template items from optional additions.
 */
export default function ClauseChecklist({
  mandatoryClauses,
  customClauses = [],
}) {
  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-semibold text-text-primary">
            Required Clause Checklist
          </h2>
          <p className="mt-0.5 text-xs text-text-secondary">
            Fixed template categories required for this agreement structure.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary-navy/10 px-2.5 py-1 text-xs font-medium text-primary-navy">
          <Lock className="h-3 w-3" aria-hidden="true" />
          {mandatoryClauses.length} Mandatory Categories
        </span>
      </div>

      <ul className="grid gap-2.5 sm:grid-cols-2">
        {mandatoryClauses.map((clause, index) => (
          <li
            key={clause.id}
            className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-bg-canvas/60 px-3.5 py-2.5 text-sm"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-success"
                aria-hidden="true"
              />
              <span className="truncate font-medium text-text-primary">
                {index + 1}. {clause.title}
              </span>
            </div>
            <span className="shrink-0 rounded bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-secondary">
              Mandatory
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">
            Optional Custom Clauses
          </h3>
          <span className="text-xs text-text-secondary">
            {customClauses.length} added
          </span>
        </div>

        {customClauses.length === 0 ? (
          <p className="mt-2 text-xs text-text-secondary">
            No optional custom clauses added yet. You can review or propose
            optional clauses in AI Clause Assistance.
          </p>
        ) : (
          <ul className="mt-2.5 space-y-2">
            {customClauses.map((clause) => (
              <li
                key={clause.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-secondary-blue/30 bg-secondary-blue/5 px-3.5 py-2.5 text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <PlusCircle
                    className="h-4 w-4 shrink-0 text-secondary-blue"
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-text-primary">
                    {clause.title}
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-secondary-blue/15 px-2.5 py-0.5 text-[11px] font-medium text-secondary-blue">
                  Added by user
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
