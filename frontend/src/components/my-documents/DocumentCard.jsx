import { Eye, FilePenLine, FileText, ShieldCheck, Trash2 } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import DocumentStatusBadge from './DocumentStatusBadge';

function formatDate(dateValue) {
  if (!dateValue) return null;
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return String(dateValue);
  return parsed.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Individual document card with distinct Rental/NDA styling, optional status & timestamps,
 * and View, Edit, Delete actions.
 */
export default function DocumentCard({ document, onView, onEdit, onDelete }) {
  const isRental =
    document.documentType === 'Rental Agreement' ||
    document.type === 'Rental Agreement';
  const Icon = isRental ? FileText : ShieldCheck;
  const typeLabel = isRental ? 'Rental Agreement' : 'NDA';

  const createdLabel = formatDate(document.createdAt);
  const updatedLabel = formatDate(document.updatedAt);

  return (
    <Card className="flex flex-col justify-between gap-4 p-5 transition-shadow hover:shadow-md">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                isRental
                  ? 'bg-primary-navy/10 text-primary-navy'
                  : 'bg-secondary-blue/10 text-secondary-blue'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-text-primary">
                {document.title || document.name || 'Untitled Document'}
              </h3>
              <span
                className={`mt-1 inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold ${
                  isRental
                    ? 'bg-primary-navy/10 text-primary-navy'
                    : 'bg-secondary-blue/10 text-secondary-blue'
                }`}
              >
                {typeLabel}
              </span>
            </div>
          </div>

          <DocumentStatusBadge status={document.status} />
        </div>

        {(createdLabel || updatedLabel) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-xs text-text-secondary">
            {createdLabel && <span>Created: {createdLabel}</span>}
            {updatedLabel && <span>Updated: {updatedLabel}</span>}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onView(document)}
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onEdit(document)}
        >
          <FilePenLine className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onDelete(document)}
          className="text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Delete</span>
        </Button>
      </div>
    </Card>
  );
}
