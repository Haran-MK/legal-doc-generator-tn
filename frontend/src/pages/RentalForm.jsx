import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileText } from 'lucide-react';
import Card from '../components/ui/Card';
import FormAlert from '../components/forms/FormAlert';
import FormField from '../components/forms/FormField';
import FormNavigation from '../components/forms/FormNavigation';
import FormReviewCard from '../components/forms/FormReviewCard';
import FormSection from '../components/forms/FormSection';
import FormSelect from '../components/forms/FormSelect';
import FormStepper from '../components/forms/FormStepper';
import FormTextarea from '../components/forms/FormTextarea';
import { useMultiStepForm } from '../hooks/useMultiStepForm';
import {
  getDepositWarning,
  getLandlordEntryWarnings,
  validateRentalStep,
} from '../utils/rentalValidation';

const RENTAL_STEPS = [
  { id: 'parties', title: 'Landlord & Tenant Details', shortTitle: 'Parties' },
  { id: 'property', title: 'Property Information', shortTitle: 'Property' },
  { id: 'rent', title: 'Rent & Security Deposit', shortTitle: 'Rent & Deposit' },
  { id: 'duration', title: 'Agreement Duration', shortTitle: 'Duration' },
  { id: 'terms', title: 'Terms & Conditions', shortTitle: 'Terms' },
  { id: 'review', title: 'Review & Proceed', shortTitle: 'Review' },
];

const INITIAL_RENTAL_DATA = {
  landlordName: '',
  landlordEmail: '',
  landlordPhone: '',
  landlordAddress: '',
  tenantName: '',
  tenantEmail: '',
  tenantPhone: '',
  tenantAddress: '',

  propertyAddress: '',
  city: '',
  district: '',
  state: 'Tamil Nadu',
  pinCode: '',
  propertyType: '',
  furnishingStatus: '',
  bedrooms: '2',
  propertyDescription: '',

  monthlyRent: '',
  securityDeposit: '',
  rentDueDate: '5th of every month',
  maintenanceCharges: '',
  electricityCharges: 'As per actual meter reading',
  waterCharges: 'Included / shared as agreed',
  otherCharges: '',
  depositWarningAcknowledged: false,

  startDate: '',
  endDate: '',
  duration: '11 Months',
  rentIncreaseTerms: 'Up to 5% on mutual renewal',
  noticePeriod: '1 Month',

  maintenanceTerms: 'Minor day-to-day repairs by tenant; structural repairs by landlord.',
  entryNoticeHours: '24',
  entryStartTime: '09:00',
  entryEndTime: '18:00',
  entryReason: 'Routine property inspection or agreed maintenance',
  sublettingTerms: 'Subletting or assigning the premises is not permitted without written consent.',
  terminationTerms: 'Either party may terminate by serving the agreed written notice period.',
  utilitiesTerms: 'Tenant pays electricity and applicable utility bills on time.',
  propertyUsageTerms: 'Residential use only; no unlawful or commercial activity.',
  additionalConditions: '',
};

const PROPERTY_TYPES = [
  'Apartment / Flat',
  'Independent House',
  'Villa',
  'Commercial Space',
  'Office Unit',
];

const FURNISHING_OPTIONS = ['Unfurnished', 'Semi-Furnished', 'Fully Furnished'];

export default function RentalForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const documentId = location.state?.documentId || null;
  const [statusNotice, setStatusNotice] = useState(null);

  const {
    currentStep,
    formData,
    errors,
    handleFieldChange,
    goToStep,
    nextStep,
    prevStep,
  } = useMultiStepForm({
    initialData: location.state?.draftData
      ? { ...INITIAL_RENTAL_DATA, ...location.state.draftData }
      : INITIAL_RENTAL_DATA,
    totalSteps: RENTAL_STEPS.length,
    validateStep: validateRentalStep,
  });

  const depositWarning = getDepositWarning(
    formData.monthlyRent,
    formData.securityDeposit
  );
  const entryWarnings = getLandlordEntryWarnings(formData);

  const handleSaveDraft = () => {
    setStatusNotice({
      variant: 'info',
      title: 'Draft Ready for Backend Integration',
      message:
        'Form data is validated and structured for POST /api/documents/rental. Draft persistence will be enabled once the backend API is connected.',
    });
  };

  const handleContinue = () => {
    navigate('/review', {
      state: {
        documentType: 'Rental Agreement',
        endpoint: '/api/documents/rental',
        draftData: formData,
        documentId,
      },
    });
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy text-white">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-primary">
            Rental Agreement Builder
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Complete the six guided steps to structure your Tamil Nadu rental
            agreement draft.
          </p>
        </div>
      </div>

      <FormStepper
        steps={RENTAL_STEPS}
        currentStep={currentStep}
        onStepSelect={goToStep}
      />

      <Card className="mt-6 space-y-6 p-6 sm:p-8">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Step {currentStep + 1}: {RENTAL_STEPS[currentStep].title}
          </h2>
        </div>

        {currentStep === 0 && (
          <div className="space-y-8">
            <FormSection
              title="Landlord Details"
              description="Enter the property owner or authorized landlord information."
            >
              <FormField
                id="landlordName"
                name="landlordName"
                label="Full name"
                value={formData.landlordName}
                onChange={handleFieldChange}
                placeholder="Sundar Rajan"
                error={errors.landlordName}
                required
              />
              <FormField
                id="landlordEmail"
                name="landlordEmail"
                label="Email"
                type="email"
                value={formData.landlordEmail}
                onChange={handleFieldChange}
                placeholder="landlord@example.com"
                error={errors.landlordEmail}
                required
              />
              <FormField
                id="landlordPhone"
                name="landlordPhone"
                label="Phone number"
                type="tel"
                value={formData.landlordPhone}
                onChange={handleFieldChange}
                placeholder="+91 98765 43210"
                error={errors.landlordPhone}
                required
              />
              <FormTextarea
                id="landlordAddress"
                name="landlordAddress"
                label="Residential address"
                value={formData.landlordAddress}
                onChange={handleFieldChange}
                placeholder="No. 12, Anna Nagar, Chennai, Tamil Nadu"
                error={errors.landlordAddress}
                className="sm:col-span-2"
                required
              />
            </FormSection>

            <FormSection
              title="Tenant Details"
              description="Enter the incoming tenant's contact and residential details."
            >
              <FormField
                id="tenantName"
                name="tenantName"
                label="Full name"
                value={formData.tenantName}
                onChange={handleFieldChange}
                placeholder="Karthik Subramanian"
                error={errors.tenantName}
                required
              />
              <FormField
                id="tenantEmail"
                name="tenantEmail"
                label="Email"
                type="email"
                value={formData.tenantEmail}
                onChange={handleFieldChange}
                placeholder="tenant@example.com"
                error={errors.tenantEmail}
                required
              />
              <FormField
                id="tenantPhone"
                name="tenantPhone"
                label="Phone number"
                type="tel"
                value={formData.tenantPhone}
                onChange={handleFieldChange}
                placeholder="+91 91234 56789"
                error={errors.tenantPhone}
                required
              />
              <FormTextarea
                id="tenantAddress"
                name="tenantAddress"
                label="Residential address"
                value={formData.tenantAddress}
                onChange={handleFieldChange}
                placeholder="Permanent residential address"
                error={errors.tenantAddress}
                className="sm:col-span-2"
                required
              />
            </FormSection>
          </div>
        )}

        {currentStep === 1 && (
          <FormSection
            title="Property Details"
            description="Provide accurate location and physical details of the rental premises."
          >
            <FormTextarea
              id="propertyAddress"
              name="propertyAddress"
              label="Property address"
              value={formData.propertyAddress}
              onChange={handleFieldChange}
              placeholder="Flat 4B, Green Park Apartments, Velachery Main Road"
              error={errors.propertyAddress}
              className="sm:col-span-2"
              required
            />
            <FormField
              id="city"
              name="city"
              label="City"
              value={formData.city}
              onChange={handleFieldChange}
              placeholder="Chennai"
              error={errors.city}
              required
            />
            <FormField
              id="district"
              name="district"
              label="District"
              value={formData.district}
              onChange={handleFieldChange}
              placeholder="Chennai"
              error={errors.district}
              required
            />
            <FormField
              id="state"
              name="state"
              label="State"
              value={formData.state}
              onChange={handleFieldChange}
              error={errors.state}
              required
            />
            <FormField
              id="pinCode"
              name="pinCode"
              label="PIN code"
              value={formData.pinCode}
              onChange={handleFieldChange}
              placeholder="600042"
              error={errors.pinCode}
              required
            />
            <FormSelect
              id="propertyType"
              name="propertyType"
              label="Property type"
              value={formData.propertyType}
              onChange={handleFieldChange}
              options={PROPERTY_TYPES}
              error={errors.propertyType}
              required
            />
            <FormSelect
              id="furnishingStatus"
              name="furnishingStatus"
              label="Furnishing status"
              value={formData.furnishingStatus}
              onChange={handleFieldChange}
              options={FURNISHING_OPTIONS}
              error={errors.furnishingStatus}
              required
            />
            <FormField
              id="bedrooms"
              name="bedrooms"
              label="Number of bedrooms"
              type="number"
              min="0"
              value={formData.bedrooms}
              onChange={handleFieldChange}
              error={errors.bedrooms}
              required
            />
            <FormTextarea
              id="propertyDescription"
              name="propertyDescription"
              label="Additional property description"
              value={formData.propertyDescription}
              onChange={handleFieldChange}
              placeholder="Parking slot, fixtures, appliances, or floor details (optional)"
              className="sm:col-span-2"
            />
          </FormSection>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <FormSection
              title="Rent & Deposit Details"
              description="Specify monthly rent, refundable security deposit, and recurring charges."
            >
              <FormField
                id="monthlyRent"
                name="monthlyRent"
                label="Monthly rent (INR)"
                type="number"
                min="1"
                value={formData.monthlyRent}
                onChange={handleFieldChange}
                placeholder="18000"
                error={errors.monthlyRent}
                required
              />
              <FormField
                id="securityDeposit"
                name="securityDeposit"
                label="Security deposit (INR)"
                type="number"
                min="0"
                value={formData.securityDeposit}
                onChange={handleFieldChange}
                placeholder="50000"
                error={errors.securityDeposit}
                required
              />
              <FormField
                id="rentDueDate"
                name="rentDueDate"
                label="Rent payment due date"
                value={formData.rentDueDate}
                onChange={handleFieldChange}
                placeholder="5th of every month"
                error={errors.rentDueDate}
                required
              />
              <FormField
                id="maintenanceCharges"
                name="maintenanceCharges"
                label="Maintenance charges (INR)"
                value={formData.maintenanceCharges}
                onChange={handleFieldChange}
                placeholder="1500 / month (optional)"
              />
              <FormField
                id="electricityCharges"
                name="electricityCharges"
                label="Electricity charges"
                value={formData.electricityCharges}
                onChange={handleFieldChange}
              />
              <FormField
                id="waterCharges"
                name="waterCharges"
                label="Water charges"
                value={formData.waterCharges}
                onChange={handleFieldChange}
              />
              <FormField
                id="otherCharges"
                name="otherCharges"
                label="Other charges"
                value={formData.otherCharges}
                onChange={handleFieldChange}
                placeholder="Parking or society fees (optional)"
                className="sm:col-span-2"
              />
            </FormSection>

            {depositWarning && (
              <FormAlert
                variant="warning"
                title="Security Deposit Exceeds 3-Month Reference"
              >
                <p>{depositWarning.message}</p>
                <label className="mt-3 flex cursor-pointer items-start gap-2.5 font-medium text-text-primary">
                  <input
                    type="checkbox"
                    name="depositWarningAcknowledged"
                    checked={formData.depositWarningAcknowledged}
                    onChange={handleFieldChange}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-navy focus:ring-secondary-blue"
                  />
                  <span>
                    I acknowledge this notice and confirm both parties agree to
                    the entered security deposit amount.
                  </span>
                </label>
                {errors.depositWarningAcknowledged && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.depositWarningAcknowledged}
                  </p>
                )}
              </FormAlert>
            )}
          </div>
        )}

        {currentStep === 3 && (
          <FormSection
            title="Agreement Timeline"
            description="Define the lease start date, end date, and renewal or notice terms."
          >
            <FormField
              id="startDate"
              name="startDate"
              label="Agreement start date"
              type="date"
              value={formData.startDate}
              onChange={handleFieldChange}
              error={errors.startDate}
              required
            />
            <FormField
              id="endDate"
              name="endDate"
              label="Agreement end date"
              type="date"
              value={formData.endDate}
              onChange={handleFieldChange}
              error={errors.endDate}
              required
            />
            <FormField
              id="duration"
              name="duration"
              label="Agreement duration"
              value={formData.duration}
              onChange={handleFieldChange}
              placeholder="11 Months"
              error={errors.duration}
              required
            />
            <FormField
              id="noticePeriod"
              name="noticePeriod"
              label="Notice period"
              value={formData.noticePeriod}
              onChange={handleFieldChange}
              placeholder="1 Month"
              error={errors.noticePeriod}
              required
            />
            <FormTextarea
              id="rentIncreaseTerms"
              name="rentIncreaseTerms"
              label="Rent increase terms"
              value={formData.rentIncreaseTerms}
              onChange={handleFieldChange}
              className="sm:col-span-2"
            />
          </FormSection>
        )}

        {currentStep === 4 && (
          <div className="space-y-6">
            <FormSection
              title="Landlord Entry Conditions"
              description="Configure notice hours, permitted entry window, and reason for entry."
            >
              <FormField
                id="entryNoticeHours"
                name="entryNoticeHours"
                label="Notice period (hours)"
                type="number"
                min="0"
                value={formData.entryNoticeHours}
                onChange={handleFieldChange}
                error={errors.entryNoticeHours}
                required
              />
              <FormField
                id="entryReason"
                name="entryReason"
                label="Reason for entry"
                value={formData.entryReason}
                onChange={handleFieldChange}
                error={errors.entryReason}
                required
              />
              <FormField
                id="entryStartTime"
                name="entryStartTime"
                label="Entry start time"
                type="time"
                value={formData.entryStartTime}
                onChange={handleFieldChange}
                error={errors.entryStartTime}
                required
              />
              <FormField
                id="entryEndTime"
                name="entryEndTime"
                label="Entry end time"
                type="time"
                value={formData.entryEndTime}
                onChange={handleFieldChange}
                error={errors.entryEndTime}
                required
              />
            </FormSection>

            {entryWarnings.length > 0 && (
              <FormAlert
                variant="warning"
                title="Landlord Entry Condition Notice"
              >
                <ul className="list-disc space-y-1 pl-4">
                  {entryWarnings.map((warn) => (
                    <li key={warn}>{warn}</li>
                  ))}
                </ul>
              </FormAlert>
            )}

            <FormSection
              title="Standard Terms & Conditions"
              description="Customize the standard clauses for this rental agreement."
            >
              <FormTextarea
                id="maintenanceTerms"
                name="maintenanceTerms"
                label="Maintenance and repairs"
                value={formData.maintenanceTerms}
                onChange={handleFieldChange}
              />
              <FormTextarea
                id="sublettingTerms"
                name="sublettingTerms"
                label="Subletting"
                value={formData.sublettingTerms}
                onChange={handleFieldChange}
              />
              <FormTextarea
                id="terminationTerms"
                name="terminationTerms"
                label="Termination"
                value={formData.terminationTerms}
                onChange={handleFieldChange}
              />
              <FormTextarea
                id="utilitiesTerms"
                name="utilitiesTerms"
                label="Utilities"
                value={formData.utilitiesTerms}
                onChange={handleFieldChange}
              />
              <FormTextarea
                id="propertyUsageTerms"
                name="propertyUsageTerms"
                label="Property usage"
                value={formData.propertyUsageTerms}
                onChange={handleFieldChange}
                className="sm:col-span-2"
              />
              <FormTextarea
                id="additionalConditions"
                name="additionalConditions"
                label="Additional conditions"
                value={formData.additionalConditions}
                onChange={handleFieldChange}
                placeholder="Any extra mutually agreed terms (optional)"
                className="sm:col-span-2"
              />
            </FormSection>
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-5">
            {statusNotice && (
              <FormAlert
                variant={statusNotice.variant}
                title={statusNotice.title}
              >
                {statusNotice.message}
              </FormAlert>
            )}

            {(depositWarning || entryWarnings.length > 0) && (
              <FormAlert variant="warning" title="Active Clause Notices">
                <ul className="list-disc space-y-1 pl-4">
                  {depositWarning && <li>{depositWarning.message}</li>}
                  {entryWarnings.map((warn) => (
                    <li key={warn}>{warn}</li>
                  ))}
                </ul>
              </FormAlert>
            )}

            <FormAlert variant="info" title="Draft Preparation Notice">
              Student project. Not legal advice. Have a lawyer check this before
              use.
            </FormAlert>

            <FormReviewCard
              title="1. Landlord & Tenant Details"
              onEdit={() => goToStep(0)}
              items={[
                { label: 'Landlord Name', value: formData.landlordName },
                { label: 'Landlord Email', value: formData.landlordEmail },
                { label: 'Landlord Phone', value: formData.landlordPhone },
                { label: 'Landlord Address', value: formData.landlordAddress },
                { label: 'Tenant Name', value: formData.tenantName },
                { label: 'Tenant Email', value: formData.tenantEmail },
                { label: 'Tenant Phone', value: formData.tenantPhone },
                { label: 'Tenant Address', value: formData.tenantAddress },
              ]}
            />

            <FormReviewCard
              title="2. Property Information"
              onEdit={() => goToStep(1)}
              items={[
                {
                  label: 'Property Address',
                  value: formData.propertyAddress,
                  fullWidth: true,
                },
                { label: 'City / District', value: `${formData.city}, ${formData.district}` },
                { label: 'State & PIN', value: `${formData.state} - ${formData.pinCode}` },
                { label: 'Property Type', value: formData.propertyType },
                { label: 'Furnishing', value: formData.furnishingStatus },
                { label: 'Bedrooms', value: formData.bedrooms },
                { label: 'Additional Description', value: formData.propertyDescription },
              ]}
            />

            <FormReviewCard
              title="3. Rent & Security Deposit"
              onEdit={() => goToStep(2)}
              items={[
                { label: 'Monthly Rent (INR)', value: formData.monthlyRent ? `₹${formData.monthlyRent}` : '' },
                { label: 'Security Deposit (INR)', value: formData.securityDeposit ? `₹${formData.securityDeposit}` : '' },
                { label: 'Rent Due Date', value: formData.rentDueDate },
                { label: 'Maintenance Charges', value: formData.maintenanceCharges },
                { label: 'Electricity Charges', value: formData.electricityCharges },
                { label: 'Water Charges', value: formData.waterCharges },
              ]}
            />

            <FormReviewCard
              title="4. Agreement Duration"
              onEdit={() => goToStep(3)}
              items={[
                { label: 'Start Date', value: formData.startDate },
                { label: 'End Date', value: formData.endDate },
                { label: 'Duration', value: formData.duration },
                { label: 'Notice Period', value: formData.noticePeriod },
                { label: 'Rent Increase Terms', value: formData.rentIncreaseTerms, fullWidth: true },
              ]}
            />

            <FormReviewCard
              title="5. Terms & Conditions"
              onEdit={() => goToStep(4)}
              items={[
                {
                  label: 'Landlord Entry',
                  value: `${formData.entryNoticeHours}h notice (${formData.entryStartTime} – ${formData.entryEndTime})`,
                },
                { label: 'Entry Reason', value: formData.entryReason },
                { label: 'Maintenance & Repairs', value: formData.maintenanceTerms },
                { label: 'Subletting', value: formData.sublettingTerms },
                { label: 'Termination', value: formData.terminationTerms },
                { label: 'Property Usage', value: formData.propertyUsageTerms },
              ]}
            />
          </div>
        )}

        <FormNavigation
          currentStep={currentStep}
          totalSteps={RENTAL_STEPS.length}
          onPrev={prevStep}
          onNext={nextStep}
          onSaveDraft={handleSaveDraft}
          onContinue={handleContinue}
          continueLabel="Continue to Review"
        />
      </Card>
    </section>
  );
}
