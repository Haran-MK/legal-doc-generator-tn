import { Lock, PlusCircle } from 'lucide-react';
import Card from '../ui/Card';

/**
 * Sidebar list of mandatory template clauses and user-accepted custom clauses.
 */
export default function ClauseSelector({
  mandatoryClauses,
  customClauses = [],
  selectedClauseId,
  onSelectClause,
}) {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="border-b border-slate-200 px-4 py-3.5">
        <h2 className="text-sm font-semibold text-text-primary">
          Document Clauses
        </h2>
        <p className="mt-0.5 text-xs text-text-secondary">
          Select a clause to inspect or request an explanation.
        </p>
      </div>

      <div className="max-h-[32rem] overflow-y-auto p-2 space-y-1">
        <p className="px-2.5 pt-1 pb-1 text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
          Mandatory Template Clauses
        </p>
        {mandatoryClauses.map((clause, index) => {
          const isSelected = clause.id === selectedClauseId;
          return (
            <button
              key={clause.id}
              type="button"
              onClick={() => onSelectClause(clause)}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue ${
                isSelected
                  ? 'bg-primary-navy text-white'
                  : 'text-text-primary hover:bg-slate-100'
              }`}
            >
              <span className="truncate">
                {index + 1}. {clause.title}
              </span>
              <Lock
                className={`h-3.5 w-3.5 shrink-0 ${
                  isSelected ? 'text-slate-200' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {customClauses.length > 0 && (
          <>
            <p className="px-2.5 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-secondary-blue">
              Optional (Added by user)
            </p>
            {customClauses.map((clause) => {
              const isSelected = clause.id === selectedClauseId;
              return (
                <button
                  key={clause.id}
                  type="button"
                  onClick={() => onSelectClause(clause)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue ${
                    isSelected
                      ? 'bg-secondary-blue text-white'
                      : 'text-text-primary hover:bg-secondary-blue/10'
                  }`}
                >
                  <span className="truncate">{clause.title}</span>
                  <PlusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </>
        )}
      </div>
    </Card>
  );
}
