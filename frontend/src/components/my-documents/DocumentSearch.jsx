import { Search } from 'lucide-react';

/**
 * Search input for filtering saved documents by title.
 */
export default function DocumentSearch({ value, onChange }) {
  return (
    <div className="relative flex-1">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-secondary"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search documents by title..."
        aria-label="Search documents by title"
        className="w-full rounded-lg border border-slate-300 bg-surface py-2.5 pr-3.5 pl-9 text-sm text-text-primary placeholder:text-slate-400 transition-colors focus:border-secondary-blue focus:outline-none focus:ring-2 focus:ring-secondary-blue/20"
      />
    </div>
  );
}
