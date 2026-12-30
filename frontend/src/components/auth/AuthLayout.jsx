import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Scale } from 'lucide-react';
import Card from '../ui/Card';

const STATUS_STYLES = {
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    Icon: AlertCircle,
  },
  success: {
    container: 'border-success/30 bg-success/10 text-success',
    Icon: CheckCircle2,
  },
  info: {
    container: 'border-secondary-blue/30 bg-secondary-blue/10 text-primary-navy',
    Icon: Info,
  },
};

/**
 * Shared authentication page wrapper with LegalDocs TN branding and status banner.
 */
export default function AuthLayout({
  title,
  subtitle,
  status,
  children,
  footer,
}) {
  const statusConfig = status ? STATUS_STYLES[status.type] : null;
  const StatusIcon = statusConfig?.Icon;

  return (
    <section className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-navy text-white">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              LegalDocs TN
            </span>
          </Link>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-text-primary">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-sm text-text-secondary">{subtitle}</p>
          )}
        </div>

        <Card className="p-6 sm:p-8">
          {status && statusConfig && (
            <div
              role="status"
              className={`mb-5 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm ${statusConfig.container}`}
            >
              <StatusIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{status.message}</span>
            </div>
          )}

          {children}
        </Card>

        {footer && (
          <div className="mt-5 text-center text-sm text-text-secondary">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}
