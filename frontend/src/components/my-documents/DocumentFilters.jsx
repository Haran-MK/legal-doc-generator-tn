/**
 * Filter and sort controls for document type, status (when available), and timestamp order.
 */
export default function DocumentFilters({
  typeFilter,
  onTypeChange,
  statusFilter,
  onStatusChange,
  availableStatuses,
  sortOrder,
  onSortChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={typeFilter}
        onChange={(e) => onTypeChange(e.target.value)}
        aria-label="Filter by document type"
        className="rounded-lg border border-slate-300 bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-secondary-blue focus:outline-none focus:ring-2 focus:ring-secondary-blue/20"
      >
        <option value="all">All Types</option>
        <option value="Rental Agreement">Rental Agreement</option>
        <option value="NDA">NDA</option>
      </select>

      {availableStatuses.length > 0 && (
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter by document status"
          className="rounded-lg border border-slate-300 bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-secondary-blue focus:outline-none focus:ring-2 focus:ring-secondary-blue/20"
        >
          <option value="all">All Statuses</option>
          {availableStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      )}

      <select
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort documents"
        className="rounded-lg border border-slate-300 bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-secondary-blue focus:outline-none focus:ring-2 focus:ring-secondary-blue/20"
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
    </div>
  );
}
