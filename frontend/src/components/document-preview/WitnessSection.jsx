/**
 * Two blank witness signature blocks required for Rental Agreements.
 */
export default function WitnessSection() {
  return (
    <div className="break-inside-avoid space-y-4 border-t border-slate-200 pt-6">
      <h3 className="text-sm font-bold uppercase tracking-wider text-primary-navy">
        Witnesses
      </h3>

      <div className="grid gap-8 sm:grid-cols-2">
        {[1, 2].map((num) => (
          <div key={num} className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs font-semibold uppercase text-text-secondary">
              Witness {num}
            </p>
            <div className="mt-8 border-b border-slate-400" />
            <p className="mt-2 text-xs text-text-secondary">
              Name: ___________________________
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              Address: ________________________
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              Date: ___________________________
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
