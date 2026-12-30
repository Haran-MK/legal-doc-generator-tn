/**
 * Renders an individual numbered legal clause with print page-break protection.
 */
export default function DocumentClause({ number, title, text, addedByUser = false }) {
  return (
    <article className="break-inside-avoid space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-text-primary">
          {number}. {title}
        </h4>
        {addedByUser && (
          <span className="rounded-full bg-secondary-blue/15 px-2.5 py-0.5 text-[11px] font-medium text-secondary-blue print:border print:border-slate-300 print:bg-transparent">
            Added by user
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-text-primary">{text}</p>
    </article>
  );
}
