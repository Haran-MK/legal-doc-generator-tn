import { Link } from 'react-router-dom';
import { FilePlus2, FileText, SearchX, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

/**
 * Empty state for zero saved documents or zero search/filter matches.
 */
export default function EmptyDocumentsState({
  isFiltered = false,
  onClearFilters,
}) {
  if (isFiltered) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-text-secondary">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-text-primary">
          No Matching Documents
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          Try adjusting your search query, type filter, or status filter.
        </p>
        <div className="mt-5 flex justify-center">
          <Button type="button" variant="outline" onClick={onClearFilters}>
            Clear Filters
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-navy/10 text-primary-navy">
        <FilePlus2 className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-text-primary">
        No Saved Documents Yet
      </h2>
      <p className="mt-2 text-sm text-text-secondary">
        Create your first Rental Agreement or Non-Disclosure Agreement to get
        started.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/rental-form">
          <Button variant="primary">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Create Rental Agreement</span>
          </Button>
        </Link>
        <Link to="/nda-form">
          <Button variant="secondary">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Create NDA</span>
          </Button>
        </Link>
      </div>
    </Card>
  );
}
