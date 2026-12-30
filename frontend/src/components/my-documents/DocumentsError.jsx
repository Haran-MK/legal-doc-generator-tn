import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

/**
 * Backend connection / API error state with Retry action.
 */
export default function DocumentsError({ message, onRetry }) {
  return (
    <Card className="mx-auto max-w-2xl border-red-200 bg-red-50/40 p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-text-primary">
        Unable to Load Documents
      </h2>
      <p className="mt-2 text-sm text-text-secondary">
        {message ||
          'The backend document service (GET /api/documents) is not connected yet. No records were loaded.'}
      </p>
      <div className="mt-5 flex justify-center">
        <Button type="button" variant="primary" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Retry</span>
        </Button>
      </div>
    </Card>
  );
}
