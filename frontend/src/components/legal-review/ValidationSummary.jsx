import Card from '../ui/Card';
import LegalWarningCard from './LegalWarningCard';
import {
  getDepositWarning,
  getLandlordEntryWarnings,
} from '../../utils/rentalValidation';

/**
 * Validation and review notice summary showing missing data, rule notices,
 * confirmation requirements, and manual review reminders without making legal judgments.
 */
export default function ValidationSummary({ documentType, draftData }) {
  const isRental = documentType === 'Rental Agreement';

  const depositWarning =
    isRental && draftData
      ? getDepositWarning(draftData.monthlyRent, draftData.securityDeposit)
      : null;

  const entryWarnings =
    isRental && draftData ? getLandlordEntryWarnings(draftData) : [];

  return (
    <Card className="space-y-4">
      <div className="border-b border-slate-100 pb-3">
        <h2 className="text-base font-semibold text-text-primary">
          Validation &amp; Review Summary
        </h2>
        <p className="mt-0.5 text-xs text-text-secondary">
          Items below highlight completeness checks and reference notices for
          manual review. They are not definitive legal judgments.
        </p>
      </div>

      {!draftData && (
        <LegalWarningCard variant="error" title="Missing Draft Information">
          No form submission data is currently loaded. Complete the{' '}
          {documentType} form before relying on this checklist.
        </LegalWarningCard>
      )}

      {depositWarning && (
        <LegalWarningCard
          variant="warning"
          title="Security Deposit Reference Notice"
        >
          <p>{depositWarning.message}</p>
          <p className="mt-1 font-medium">
            Confirmation status:{' '}
            {draftData.depositWarningAcknowledged
              ? 'Acknowledged by user during form entry.'
              : 'Requires user acknowledgment in Step 3.'}
          </p>
        </LegalWarningCard>
      )}

      {entryWarnings.length > 0 && (
        <LegalWarningCard
          variant="warning"
          title="Landlord Entry Reference Notices"
        >
          <ul className="list-disc space-y-1 pl-4">
            {entryWarnings.map((warn) => (
              <li key={warn}>{warn}</li>
            ))}
          </ul>
        </LegalWarningCard>
      )}

      <LegalWarningCard variant="info" title="Manual Review Required">
        Student project. Not legal advice. Please review all party details,
        dates, and custom conditions, and have a qualified lawyer check the
        final document before use.
      </LegalWarningCard>
    </Card>
  );
}
