import { useEffect } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Confirmation dialog before calling DELETE /api/documents/:id.
 */
export default function DeleteDocumentDialog({
  document: targetDoc,
  isDeleting,
  error,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!targetDoc) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [targetDoc, isDeleting, onCancel]);

  if (!targetDoc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-surface p-6 shadow-xl">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="delete-dialog-title"
              className="text-base font-semibold text-text-primary"
            >
              Delete Document
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-text-primary">
                {targetDoc.title || targetDoc.name || 'this document'}
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
          >
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={isDeleting}
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={isDeleting}
            onClick={() => onConfirm(targetDoc)}
            className="bg-red-600 hover:bg-red-700 focus-visible:ring-red-600"
          >
            {isDeleting && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
