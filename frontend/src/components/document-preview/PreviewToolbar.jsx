import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Loader2, Pencil, Printer } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Sticky responsive toolbar for the Document Preview workspace.
 * Hidden during print output.
 */
export default function PreviewToolbar({
  title,
  documentType,
  editRoute,
  reviewState,
  onDownloadPdf,
  onPrint,
  isDownloading,
  hasDocument,
}) {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-200 bg-surface/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/review" state={reviewState}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Review</span>
            </Button>
          </Link>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-base font-bold text-text-primary sm:text-lg">
                {title}
              </h1>
              <span className="rounded-full bg-primary-navy/10 px-2.5 py-0.5 text-xs font-medium text-primary-navy">
                {documentType}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link to={editRoute}>
            <Button variant="outline" size="sm">
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Document</span>
            </Button>
          </Link>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!hasDocument}
            onClick={onPrint}
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print Preview</span>
          </Button>

          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={!hasDocument || isDownloading}
            onClick={onDownloadPdf}
          >
            {isDownloading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isDownloading ? 'Preparing PDF...' : 'Download PDF'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
