const STATUS_STYLES = {
  Draft: 'bg-slate-100 text-text-secondary',
  'Ready for Review': 'bg-warning/15 text-warning',
  Completed: 'bg-success/10 text-success',
};

/**
 * Renders a status badge only when status is supplied by the backend.
 */
export default function DocumentStatusBadge({ status }) {
  if (!status) return null;

  const badgeStyle = STATUS_STYLES[status] || 'bg-slate-100 text-text-primary';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyle}`}
    >
      {status}
    </span>
  );
}
