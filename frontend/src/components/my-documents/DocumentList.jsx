import DocumentCard from './DocumentCard';

/**
 * Responsive grid of saved user documents.
 */
export default function DocumentList({ documents, onView, onEdit, onDelete }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => (
        <DocumentCard
          key={doc.id || doc._id}
          document={doc}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
