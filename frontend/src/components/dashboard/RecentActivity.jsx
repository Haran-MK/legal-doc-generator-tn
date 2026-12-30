import { Clock } from 'lucide-react';
import Card from '../ui/Card';

/**
 * Recent activity feed displaying clearly labelled demonstration events.
 */
export default function RecentActivity({ activities }) {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
        <h2 className="text-base font-semibold text-text-primary">
          Recent Activity
        </h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
          Sample Data
        </span>
      </div>

      <ul className="divide-y divide-slate-100">
        {activities.map((item) => (
          <li key={item.id} className="flex items-start gap-3 px-6 py-4">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-navy/10 text-primary-navy">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text-primary">
                {item.title}
              </p>
              <p className="mt-0.5 text-xs text-text-secondary">
                {item.detail}
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-400">
                {item.time}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
