/**
 * Formal legal document header displaying title, type, and optional creation/reference metadata.
 */
export default function DocumentHeader({
  title,
  documentType,
  createdAt,
  documentId,
}) {
  return (
    <div className="border-b-2 border-primary-navy pb-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-secondary-blue">
        {documentType}
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-text-primary">
        {title}
      </h2>

      {(createdAt || documentId) && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-text-secondary">
          {createdAt && <span>Created: {createdAt}</span>}
          {documentId && <span>Reference ID: {documentId}</span>}
        </div>
      )}
    </div>
  );
}
