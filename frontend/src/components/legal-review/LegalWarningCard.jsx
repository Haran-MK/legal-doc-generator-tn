import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const STYLES = {
  warning: {
    box: 'border-warning/40 bg-warning/10 text-text-primary',
    icon: 'text-warning',
    Icon: AlertTriangle,
  },
  error: {
    box: 'border-red-200 bg-red-50 text-red-900',
    icon: 'text-red-600',
    Icon: AlertCircle,
  },
  info: {
    box: 'border-secondary-blue/30 bg-secondary-blue/10 text-primary-navy',
    icon: 'text-secondary-blue',
    Icon: Info,
  },
};

/**
 * Reusable warning, error, or informational notice card for legal review checks.
 */
export default function LegalWarningCard({ variant = 'warning', title, children }) {
  const cfg = STYLES[variant] || STYLES.warning;
  const Icon = cfg.Icon;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-xl border p-4 ${cfg.box}`}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${cfg.icon}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title && <p className="text-sm font-semibold">{title}</p>}
        <div className="mt-0.5 text-xs leading-relaxed sm:text-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
