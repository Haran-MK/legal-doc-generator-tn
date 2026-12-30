import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const ALERT_VARIANTS = {
  warning: {
    box: 'border-warning/40 bg-warning/10 text-text-primary',
    icon: 'text-warning',
    Icon: AlertTriangle,
  },
  info: {
    box: 'border-secondary-blue/30 bg-secondary-blue/10 text-primary-navy',
    icon: 'text-secondary-blue',
    Icon: Info,
  },
  success: {
    box: 'border-success/30 bg-success/10 text-success',
    icon: 'text-success',
    Icon: CheckCircle2,
  },
};

/**
 * Reusable alert banner for form warnings, notices, and service-ready feedback.
 */
export default function FormAlert({ variant = 'warning', title, children }) {
  const config = ALERT_VARIANTS[variant] || ALERT_VARIANTS.warning;
  const Icon = config.Icon;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${config.box}`}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config.icon}`} aria-hidden="true" />
      <div className="space-y-1">
        {title && <p className="font-semibold">{title}</p>}
        <div className="text-xs leading-relaxed sm:text-sm">{children}</div>
      </div>
    </div>
  );
}
