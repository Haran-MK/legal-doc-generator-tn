import { Link } from 'react-router-dom';
import { Eye, FilePenLine, ArrowUpRight } from 'lucide-react';
import Card from '../ui/Card';

const STATUS_BADGES = {
  Draft: 'bg-slate-100 text-text-secondary',
  'Ready for Review': 'bg-warning/15 text-warning',
  Completed: 'bg-success/10 text-success',
};

/**
 * Responsive demonstration documents table with search filtering and View/Edit links.
 */
export default function RecentDocuments({ documents, searchQuery }) {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-base font-semibold text-text-primary">
            Recent Documents
          </h2>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
            Demonstration Data — Not saved in backend
          </span>
        </div>

        <Link
          to="/my-documents"
          className="inline-flex items-center gap-1 text-sm font-medium text-secondary-blue transition-colors hover:text-primary-navy hover:underline"
        >
          <span>View All Documents</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {documents.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-text-secondary">
          No demonstration records match &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-bg-canvas/70 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <th scope="col" className="px-6 py-3.5">
                  Document Name
                </th>
                <th scope="col" className="px-6 py-3.5">
                  Document Type
                </th>
                <th scope="col" className="px-6 py-3.5">
                  Last Updated
                </th>
                <th scope="col" className="px-6 py-3.5">
                  Status
                </th>
                <th scope="col" className="px-6 py-3.5 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((doc) => {
                const badgeClass =
                  STATUS_BADGES[doc.status] || STATUS_BADGES.Draft;
                return (
                  <tr
                    key={doc.id}
                    className="transition-colors hover:bg-bg-canvas/50"
                  >
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-text-primary">
                      {doc.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-text-secondary">
                      {doc.type}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-text-secondary">
                      {doc.lastUpdated}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${badgeClass}`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          to="/preview"
                          aria-label={`View ${doc.name}`}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View</span>
                        </Link>
                        <Link
                          to={doc.editRoute}
                          aria-label={`Edit ${doc.name}`}
                          className="inline-flex items-center gap-1 rounded-md border border-secondary-blue/30 bg-secondary-blue/5 px-2.5 py-1.5 text-xs font-medium text-secondary-blue transition-colors hover:bg-secondary-blue/10"
                        >
                          <FilePenLine
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Edit</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
