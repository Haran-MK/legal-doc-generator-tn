import { AlertTriangle } from 'lucide-react';

/**
 * Prominent legal disclaimer banner required across the landing page.
 */
export default function DisclaimerBanner() {
  return (
    <section
      aria-label="Legal disclaimer"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div
        role="note"
        className="flex flex-col items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 p-5 sm:flex-row sm:items-center sm:gap-4"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-warning/20 text-warning">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold text-text-primary sm:text-base">
            Student project. Not legal advice. Have a lawyer check this before
            use.
          </p>
          <p className="mt-0.5 text-xs text-text-secondary sm:text-sm">
            This platform assists with document preparation and organization
            only and does not replace qualified legal counsel.
          </p>
        </div>
      </div>
    </section>
  );
}
