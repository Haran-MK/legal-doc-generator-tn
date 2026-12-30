import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FilePlus2, FileText, Info, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DocumentPage from '../components/document-preview/DocumentPage';
import PreviewToolbar from '../components/document-preview/PreviewToolbar';
import LegalWarningCard from '../components/legal-review/LegalWarningCard';
import documentService from '../services/documentService';
import { buildCanonicalDocument } from '../utils/documentPreviewBuilder';

export default function Preview() {
  const location = useLocation();
  const documentType = location.state?.documentType || 'Rental Agreement';
  const draftData = location.state?.draftData || null;
  const customClauses = useMemo(
    () => location.state?.customClauses || [],
    [location.state?.customClauses]
  );
  const documentId = location.state?.documentId || null;
  const createdAt = location.state?.createdAt || null;

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(null);

  const canonicalDoc = useMemo(
    () =>
      buildCanonicalDocument({
        documentType,
        draftData,
        customClauses,
        documentId,
        createdAt,
      }),
    [documentType, draftData, customClauses, documentId, createdAt]
  );

  const editRoute =
    documentType === 'Rental Agreement' ? '/rental-form' : '/nda-form';

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    setDownloadNotice(null);

    try {
      const targetId = documentId || 'draft';
      const response = await documentService.downloadDocumentPdf(targetId, {
        documentType,
        draftData,
        customClauses: canonicalDoc?.customClauses || [],
      });

      if (response?.data instanceof Blob) {
        const url = window.URL.createObjectURL(response.data);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${documentType.toLowerCase().replace(/\s+/g, '-')}.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        'Backend PDF generation service (POST /api/documents/:id/pdf) is not connected yet. Your document preview remains available, and you can use Print Preview in the meantime.';
      setDownloadNotice({ variant: 'warning', message });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-canvas print:bg-white">
      <PreviewToolbar
        title={canonicalDoc?.title || 'Document Preview'}
        documentType={documentType}
        editRoute={editRoute}
        reviewState={{ documentType, draftData, customClauses }}
        onDownloadPdf={handleDownloadPdf}
        onPrint={() => window.print()}
        isDownloading={isDownloading}
        hasDocument={Boolean(canonicalDoc)}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 print:p-0">
        {downloadNotice && (
          <div className="mb-6 print:hidden">
            <LegalWarningCard
              variant={downloadNotice.variant}
              title="PDF Service Unavailable"
            >
              {downloadNotice.message}
            </LegalWarningCard>
          </div>
        )}

        {!canonicalDoc ? (
          <Card className="mx-auto max-w-2xl space-y-5 p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-navy/10 text-primary-navy">
              <FilePlus2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                No Document Draft Loaded
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Create or edit a Rental Agreement or Non-Disclosure Agreement
                first to inspect its formatted preview here.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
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
              <Link to="/dashboard">
                <Button variant="outline">Back to Dashboard</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 xl:grid-cols-12 print:block">
            <div className="xl:col-span-9">
              <DocumentPage canonicalDoc={canonicalDoc} draftData={draftData} />
            </div>

            <aside className="space-y-4 xl:col-span-3 print:hidden">
              <Card className="space-y-4 p-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Info
                    className="h-4 w-4 text-secondary-blue"
                    aria-hidden="true"
                  />
                  <h2 className="text-sm font-semibold text-text-primary">
                    Document Information
                  </h2>
                </div>

                <dl className="space-y-2.5 text-xs">
                  <div>
                    <dt className="text-text-secondary">Document Type</dt>
                    <dd className="mt-0.5 font-semibold text-text-primary">
                      {canonicalDoc.documentType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary">Mandatory Clauses</dt>
                    <dd className="mt-0.5 font-semibold text-text-primary">
                      {canonicalDoc.mandatoryClauses.length} included
                    </dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary">
                      Custom Clauses (Added by user)
                    </dt>
                    <dd className="mt-0.5 font-semibold text-text-primary">
                      {canonicalDoc.customClauses.length} included
                    </dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary">PDF Endpoint</dt>
                    <dd className="mt-0.5 font-mono text-[11px] text-secondary-blue">
                      POST /api/documents/:id/pdf
                    </dd>
                  </div>
                </dl>
              </Card>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
