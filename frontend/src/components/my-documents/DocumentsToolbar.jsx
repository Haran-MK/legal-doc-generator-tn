import { Link } from 'react-router-dom';
import { FilePlus2, FolderOpen } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Header toolbar for My Documents with title, actual record count (only when loaded),
 * and Create New Document action.
 */
export default function DocumentsToolbar({ totalCount, hasLoaded }) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy text-white">
          <FolderOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              My Documents
            </h1>
            {hasLoaded && typeof totalCount === 'number' && (
              <span className="rounded-full bg-primary-navy/10 px-2.5 py-0.5 text-xs font-semibold text-primary-navy">
                {totalCount} {totalCount === 1 ? 'Document' : 'Documents'}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-text-secondary">
            View, search, edit, and manage your saved Rental Agreements and
            NDAs.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link to="/rental-form">
          <Button variant="primary" size="md">
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>Create New Document</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
