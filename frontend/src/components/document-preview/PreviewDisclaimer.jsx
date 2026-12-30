import { AlertTriangle } from 'lucide-react';

/**
 * Legal disclaimer printed on every document preview and PDF.
 */
export default function PreviewDisclaimer() {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-xs text-text-primary print:border-slate-300 print:bg-slate-50"
    >
      <AlertTriangle
        className="mt-0.5 h-4 w-4 shrink-0 text-warning print:text-slate-700"
        aria-hidden="true"
      />
      <p className="font-semibold">
        Student project. Not legal advice. Have a lawyer check this before use.
      </p>
    </div>
  );
}
