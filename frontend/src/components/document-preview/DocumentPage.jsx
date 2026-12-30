import DocumentClause from './DocumentClause';
import DocumentHeader from './DocumentHeader';
import PartiesSection from './PartiesSection';
import PreviewDisclaimer from './PreviewDisclaimer';
import SignatureSection from './SignatureSection';
import WitnessSection from './WitnessSection';

/**
 * Canonical A4-style legal document sheet used for both screen preview and print/PDF output.
 */
export default function DocumentPage({ canonicalDoc, draftData }) {
  if (!canonicalDoc) return null;

  const allClauses = [
    ...canonicalDoc.mandatoryClauses.map((c) => ({ ...c, addedByUser: false })),
    ...canonicalDoc.customClauses.map((c) => ({ ...c, addedByUser: true })),
  ];

  return (
    <div className="mx-auto max-w-[820px] rounded-xl border border-slate-200 bg-surface p-6 shadow-md sm:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
      <div className="space-y-8">
        <PreviewDisclaimer />

        <DocumentHeader
          title={canonicalDoc.title}
          documentType={canonicalDoc.documentType}
          createdAt={canonicalDoc.createdAt}
          documentId={canonicalDoc.documentId}
        />

        <PartiesSection
          documentType={canonicalDoc.documentType}
          draftData={draftData}
        />

        <div className="space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary-navy">
            Terms &amp; Clauses
          </h3>
          {allClauses.map((clause, index) => (
            <DocumentClause
              key={clause.id}
              number={index + 1}
              title={clause.title}
              text={clause.text}
              addedByUser={clause.addedByUser}
            />
          ))}
        </div>

        <SignatureSection
          documentType={canonicalDoc.documentType}
          draftData={draftData}
        />

        {canonicalDoc.hasWitnesses && <WitnessSection />}

        <div className="border-t border-slate-200 pt-4">
          <PreviewDisclaimer />
        </div>
      </div>
    </div>
  );
}
