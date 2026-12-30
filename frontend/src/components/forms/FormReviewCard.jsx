import { Pencil } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Organized review card displaying entered section fields with an Edit step action.
 */
export default function FormReviewCard({ title, items, onEdit }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-bg-canvas/50 p-5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
        {onEdit && (
          <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </Button>
        )}
      </div>

      <dl className="mt-3.5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className={item.fullWidth ? 'sm:col-span-2' : undefined}
          >
            <dt className="text-xs font-medium text-text-secondary">
              {item.label}
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary break-words">
              {item.value || (
                <span className="font-normal text-slate-400">Not provided</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
