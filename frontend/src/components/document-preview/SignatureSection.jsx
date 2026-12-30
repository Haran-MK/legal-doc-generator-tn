/**
 * Blank physical signature spaces for both parties (no electronic signatures).
 */
export default function SignatureSection({ documentType, draftData }) {
  const isRental = documentType === 'Rental Agreement';

  const leftParty = isRental
    ? { role: 'Landlord Signature', name: draftData.landlordName }
    : { role: 'Disclosing Party Signature', name: draftData.disclosingPartyName };

  const rightParty = isRental
    ? { role: 'Tenant Signature', name: draftData.tenantName }
    : { role: 'Receiving Party Signature', name: draftData.receivingPartyName };

  return (
    <div className="break-inside-avoid space-y-4 border-t border-slate-200 pt-6">
      <h3 className="text-sm font-bold uppercase tracking-wider text-primary-navy">
        Signatures
      </h3>

      <div className="grid gap-8 sm:grid-cols-2">
        {[leftParty, rightParty].map((party) => (
          <div
            key={party.role}
            className="rounded-lg border border-slate-200 p-4"
          >
            <p className="text-xs font-semibold uppercase text-text-secondary">
              {party.role}
            </p>
            <div className="mt-10 border-b border-slate-400" />
            <p className="mt-2 text-xs text-text-primary">
              Name: {party.name || '___________________________'}
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              Date: ___________________________
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
