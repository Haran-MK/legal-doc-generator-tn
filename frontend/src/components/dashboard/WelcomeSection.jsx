import { Link } from 'react-router-dom';
import { FilePlus2 } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Dashboard welcome banner with primary document creation CTA.
 */
export default function WelcomeSection() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-surface p-6 shadow-sm sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Welcome back!
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage your documents and create new agreements from your workspace.
        </p>
      </div>

      <Link to="/rental-form" className="shrink-0">
        <Button variant="primary" size="lg">
          <FilePlus2 className="h-4 w-4" aria-hidden="true" />
          <span>Create New Document</span>
        </Button>
      </Link>
    </div>
  );
}
