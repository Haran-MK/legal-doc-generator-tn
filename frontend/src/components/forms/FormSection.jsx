/**
 * Titled sub-section inside a multi-step form card.
 */
export default function FormSection({ title, description, children }) {
  return (
    <div className="space-y-4">
      <div className="border-b border-slate-100 pb-2.5">
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-text-secondary">{description}</p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}
