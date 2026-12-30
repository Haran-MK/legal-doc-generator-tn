import Card from '../ui/Card';

/**
 * Skeleton loading cards while fetching documents from the backend.
 */
export default function DocumentsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading documents"
      className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {[1, 2, 3].map((item) => (
        <Card key={item} className="animate-pulse space-y-4 p-5">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg bg-slate-200" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 rounded bg-slate-200" />
              <div className="h-3 w-1/3 rounded bg-slate-100" />
            </div>
          </div>
          <div className="h-3 w-1/2 rounded bg-slate-100" />
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
            <div className="h-8 w-16 rounded bg-slate-200" />
            <div className="h-8 w-16 rounded bg-slate-200" />
          </div>
        </Card>
      ))}
    </div>
  );
}
