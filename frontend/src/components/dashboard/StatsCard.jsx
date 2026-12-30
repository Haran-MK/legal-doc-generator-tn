import Card from '../ui/Card';

const TONE_STYLES = {
  navy: 'bg-primary-navy/10 text-primary-navy',
  blue: 'bg-secondary-blue/10 text-secondary-blue',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/15 text-warning',
};

/**
 * Single statistics summary card for the dashboard overview.
 */
export default function StatsCard({ label, value, helper, icon: Icon, tone = 'navy' }) {
  const toneClass = TONE_STYLES[tone] || TONE_STYLES.navy;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary">
            {value}
          </p>
          {helper && (
            <p className="mt-1 text-xs text-text-secondary">{helper}</p>
          )}
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${toneClass}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </Card>
  );
}
