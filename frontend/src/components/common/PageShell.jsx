import Card from '../ui/Card';

/**
 * Minimal page shell used during Phase 1 setup to verify routing and layout
 * without duplicating boilerplate across placeholder pages.
 */
export default function PageShell({
  title,
  description,
  route,
  icon: Icon,
  children,
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3.5">
            {Icon && (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy/10 text-primary-navy">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
                {title}
              </h1>
              {description && (
                <p className="mt-1 text-sm text-text-secondary">{description}</p>
              )}
            </div>
          </div>

          {route && (
            <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-secondary-blue">
              {route}
            </span>
          )}
        </div>

        {children && <div className="mt-6 border-t border-slate-100 pt-5">{children}</div>}
      </Card>
    </section>
  );
}
