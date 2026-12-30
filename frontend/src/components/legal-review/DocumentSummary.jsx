import { Link } from 'react-router-dom';
import { FileText, Pencil, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import LegalWarningCard from './LegalWarningCard';

/**
 * Displays a summary of the current document draft (using Phase 5 form state when available).
 * Never invents user information when no draft is loaded.
 */
export default function DocumentSummary({ documentType, draftData }) {
  const isRental = documentType === 'Rental Agreement';
  const editRoute = isRental ? '/rental-form' : '/nda-form';
  const Icon = isRental ? FileText : ShieldCheck;

  return (
    <Card className="space-y-5">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-navy/10 text-primary-navy">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Document Summary
            </h2>
            <p className="text-xs text-text-secondary">
              Document Type: <span className="font-medium text-text-primary">{documentType}</span>
            </p>
          </div>
        </div>

        <Link to={editRoute}>
          <Button variant="outline" size="sm">
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Document</span>
          </Button>
        </Link>
      </div>

      {!draftData ? (
        <LegalWarningCard variant="info" title="No Active Draft Loaded">
          You opened Document Review directly without submitting a form in this
          session. Start or edit a{' '}
          <Link to={editRoute} className="font-semibold underline">
            {documentType}
          </Link>{' '}
          to populate party and agreement details here.
        </LegalWarningCard>
      ) : isRental ? (
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-text-secondary">Landlord</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.landlordName || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Tenant</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.tenantName || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Property Location</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {[draftData.city, draftData.district, draftData.state]
                .filter(Boolean)
                .join(', ') || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Monthly Rent</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.monthlyRent ? `₹${draftData.monthlyRent}` : 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Security Deposit</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.securityDeposit
                ? `₹${draftData.securityDeposit}`
                : 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Agreement Term</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.duration || 'Not provided'}
              {draftData.startDate && draftData.endDate
                ? ` (${draftData.startDate} to ${draftData.endDate})`
                : ''}
            </dd>
          </div>
        </dl>
      ) : (
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-text-secondary">Disclosing Party</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.disclosingPartyName || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Receiving Party</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.receivingPartyName || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Agreement Title</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.agreementTitle || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Effective Date</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.effectiveDate || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Agreement Duration</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.agreementDuration || 'Not provided'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-secondary">Confidentiality Duration</dt>
            <dd className="mt-0.5 text-sm font-medium text-text-primary">
              {draftData.confidentialityDuration || 'Not provided'}
            </dd>
          </div>
        </dl>
      )}
    </Card>
  );
}
