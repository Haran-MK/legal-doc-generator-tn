import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DeleteDocumentDialog from '../components/my-documents/DeleteDocumentDialog';
import DocumentFilters from '../components/my-documents/DocumentFilters';
import DocumentList from '../components/my-documents/DocumentList';
import DocumentSearch from '../components/my-documents/DocumentSearch';
import DocumentsError from '../components/my-documents/DocumentsError';
import DocumentsLoading from '../components/my-documents/DocumentsLoading';
import DocumentsToolbar from '../components/my-documents/DocumentsToolbar';
import EmptyDocumentsState from '../components/my-documents/EmptyDocumentsState';
import LegalWarningCard from '../components/legal-review/LegalWarningCard';
import documentService from '../services/documentService';

export default function MyDocuments() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const fetchDocuments = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const response = await documentService.getDocuments();
      const list = Array.isArray(response?.data)
        ? response.data
        : Array.isArray(response?.data?.documents)
          ? response.data.documents
          : [];
      setDocuments(list);
      setHasLoaded(true);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        'Unable to connect to the backend document service (GET /api/documents). No records were loaded.';
      setFetchError(message);
      setHasLoaded(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const availableStatuses = useMemo(() => {
    const set = new Set();
    documents.forEach((doc) => {
      if (doc.status) set.add(doc.status);
    });
    return Array.from(set);
  }, [documents]);

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = documents.filter((doc) => {
      const title = (doc.title || doc.name || '').toLowerCase();
      const docType = doc.documentType || doc.type || '';
      const docStatus = doc.status || '';

      const matchesSearch = !query || title.includes(query);
      const matchesType = typeFilter === 'all' || docType === typeFilter;
      const matchesStatus = statusFilter === 'all' || docStatus === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });
  }, [documents, searchQuery, typeFilter, statusFilter, sortOrder]);

  const isFiltered =
    searchQuery.trim() !== '' || typeFilter !== 'all' || statusFilter !== 'all';

  const handleClearFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setStatusFilter('all');
  };

  const handleViewDocument = (doc) => {
    const docType = doc.documentType || doc.type || 'Rental Agreement';
    navigate('/preview', {
      state: {
        documentType: docType,
        draftData: doc.data || doc.draftData || null,
        customClauses: doc.customClauses || [],
        documentId: doc.id || doc._id || null,
        createdAt: doc.createdAt || null,
      },
    });
  };

  const handleEditDocument = (doc) => {
    const docType = doc.documentType || doc.type || 'Rental Agreement';
    const targetRoute =
      docType === 'Rental Agreement' ? '/rental-form' : '/nda-form';
    navigate(targetRoute, {
      state: {
        documentId: doc.id || doc._id || null,
        draftData: doc.data || doc.draftData || null,
      },
    });
  };

  const handleConfirmDelete = async (doc) => {
    const id = doc.id || doc._id;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await documentService.deleteDocument(id);
      setDocuments((prev) => prev.filter((item) => (item.id || item._id) !== id));
      setDeleteTarget(null);
      setFeedback({
        variant: 'info',
        title: 'Document Deleted',
        message: `"${doc.title || doc.name || 'Document'}" was deleted.`,
      });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        'Failed to delete document. Please verify the backend service is running.';
      setDeleteError(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <DocumentsToolbar totalCount={documents.length} hasLoaded={hasLoaded} />

      {feedback && (
        <LegalWarningCard variant={feedback.variant} title={feedback.title}>
          {feedback.message}
        </LegalWarningCard>
      )}

      {hasLoaded && documents.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-surface p-4 shadow-sm lg:flex-row lg:items-center">
          <DocumentSearch value={searchQuery} onChange={setSearchQuery} />
          <DocumentFilters
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            availableStatuses={availableStatuses}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />
        </div>
      )}

      {isLoading ? (
        <DocumentsLoading />
      ) : fetchError ? (
        <DocumentsError message={fetchError} onRetry={fetchDocuments} />
      ) : documents.length === 0 ? (
        <EmptyDocumentsState isFiltered={false} />
      ) : filteredDocuments.length === 0 ? (
        <EmptyDocumentsState
          isFiltered={isFiltered}
          onClearFilters={handleClearFilters}
        />
      ) : (
        <DocumentList
          documents={filteredDocuments}
          onView={handleViewDocument}
          onEdit={handleEditDocument}
          onDelete={(doc) => {
            setDeleteError(null);
            setDeleteTarget(doc);
          }}
        />
      )}

      <LegalWarningCard variant="warning" title="Legal Disclaimer">
        Student project. Not legal advice. Have a lawyer check this before use.
      </LegalWarningCard>

      <DeleteDocumentDialog
        document={deleteTarget}
        isDeleting={isDeleting}
        error={deleteError}
        onCancel={() => {
          if (!isDeleting) {
            setDeleteTarget(null);
            setDeleteError(null);
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
