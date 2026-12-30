/**
 * Displays structured party and property/purpose details inside the document page.
 */
export default function PartiesSection({ documentType, draftData }) {
  const isRental = documentType === 'Rental Agreement';

  if (isRental) {
    return (
      <div className="break-inside-avoid space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-primary-navy">
          Parties &amp; Property Details
        </h3>
        <div className="grid gap-4 rounded-lg border border-slate-200 bg-bg-canvas/50 p-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase text-text-secondary">
              Landlord
            </p>
            <p className="mt-1 font-semibold text-text-primary">
              {draftData.landlordName || '[Not provided]'}
            </p>
            <p className="text-xs text-text-secondary">
              {draftData.landlordEmail}
              {draftData.landlordPhone ? ` • ${draftData.landlordPhone}` : ''}
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              {draftData.landlordAddress || '[Address not provided]'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-text-secondary">
              Tenant
            </p>
            <p className="mt-1 font-semibold text-text-primary">
              {draftData.tenantName || '[Not provided]'}
            </p>
            <p className="text-xs text-text-secondary">
              {draftData.tenantEmail}
              {draftData.tenantPhone ? ` • ${draftData.tenantPhone}` : ''}
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              {draftData.tenantAddress || '[Address not provided]'}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-3 sm:col-span-2">
            <p className="text-xs font-semibold uppercase text-text-secondary">
              Premises Address
            </p>
            <p className="mt-1 text-sm text-text-primary">
              {[
                draftData.propertyAddress,
                draftData.city,
                draftData.district,
                draftData.state,
                draftData.pinCode,
              ]
                .filter(Boolean)
                .join(', ') || '[Not provided]'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="break-inside-avoid space-y-4">
      <h3 className="text-sm font-bold uppercase tracking-wider text-primary-navy">
        Parties &amp; Agreement Purpose
      </h3>
      <div className="grid gap-4 rounded-lg border border-slate-200 bg-bg-canvas/50 p-4 text-sm sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase text-text-secondary">
            Disclosing Party
          </p>
          <p className="mt-1 font-semibold text-text-primary">
            {draftData.disclosingPartyName || '[Not provided]'}
          </p>
          <p className="text-xs text-text-secondary">
            {draftData.disclosingPartyEmail}
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            {draftData.disclosingPartyAddress || '[Address not provided]'}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase text-text-secondary">
            Receiving Party
          </p>
          <p className="mt-1 font-semibold text-text-primary">
            {draftData.receivingPartyName || '[Not provided]'}
          </p>
          <p className="text-xs text-text-secondary">
            {draftData.receivingPartyEmail}
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            {draftData.receivingPartyAddress || '[Address not provided]'}
          </p>
        </div>

        <div className="border-t border-slate-200 pt-3 sm:col-span-2">
          <p className="text-xs font-semibold uppercase text-text-secondary">
            Business Purpose
          </p>
          <p className="mt-1 text-sm text-text-primary">
            {draftData.businessPurpose || '[Not provided]'}
          </p>
        </div>
      </div>
    </div>
  );
}
