import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Card from '../components/ui/Card';
import FormAlert from '../components/forms/FormAlert';
import FormField from '../components/forms/FormField';
import FormNavigation from '../components/forms/FormNavigation';
import FormReviewCard from '../components/forms/FormReviewCard';
import FormSection from '../components/forms/FormSection';
import FormStepper from '../components/forms/FormStepper';
import FormTextarea from '../components/forms/FormTextarea';
import { useMultiStepForm } from '../hooks/useMultiStepForm';
import { validateNdaStep } from '../utils/ndaValidation';

const NDA_STEPS = [
  { id: 'parties', title: 'Parties Information', shortTitle: 'Parties' },
  { id: 'purpose', title: 'Agreement Purpose', shortTitle: 'Purpose' },
  { id: 'confidential', title: 'Confidential Information', shortTitle: 'Confidential Info' },
  { id: 'obligations', title: 'Obligations & Exclusions', shortTitle: 'Obligations' },
  { id: 'duration', title: 'Duration & Termination', shortTitle: 'Duration' },
  { id: 'review', title: 'Review & Proceed', shortTitle: 'Review' },
];

const INITIAL_NDA_DATA = {
  disclosingPartyName: '',
  disclosingPartyEmail: '',
  disclosingPartyAddress: '',
  receivingPartyName: '',
  receivingPartyEmail: '',
  receivingPartyAddress: '',

  agreementTitle: 'Mutual Non-Disclosure Agreement',
  businessPurpose: '',
  projectDescription: '',
  effectiveDate: '',

  confidentialDefinition:
    'All non-public business, technical, financial, or proprietary information disclosed in written, electronic, or oral form.',
  businessInfo: true,
  technicalInfo: true,
  financialInfo: true,
  otherConfidentialMaterial: '',

  receivingPartyObligations:
    'Maintain strict confidentiality, restrict access to authorized personnel, and use information solely for the stated business purpose.',
  permittedDisclosures:
    'Disclosures required by law or court order with prior written notice where legally permitted.',
  excludePublicInfo: true,
  excludePreviouslyKnown: true,
  excludeIndependentlyDeveloped: true,

  agreementDuration: '2 Years',
  confidentialityDuration: '3 Years after termination',
  terminationConditions:
    'Either party may terminate this agreement with 30 days prior written notice.',
  returnOfMaterials:
    'Upon termination or request, the receiving party shall return or destroy all confidential materials within 15 days.',
  breachTerms:
    'Disclosing party may seek appropriate remedies for unauthorized disclosure or misuse of confidential information.',
};

export default function NDAForm() {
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
      ? { ...INITIAL_NDA_DATA, ...location.state.draftData }
      : INITIAL_NDA_DATA,
    totalSteps: NDA_STEPS.length,
    validateStep: validateNdaStep,
  });

  const handleSaveDraft = () => {
    setStatusNotice({
      variant: 'info',
      title: 'Draft Ready for Backend Integration',
      message:
        'Form data is validated and structured for POST /api/documents/nda. Draft persistence will be enabled once the backend API is connected.',
    });
  };

  const handleContinue = () => {
    navigate('/review', {
      state: {
        documentType: 'Non-Disclosure Agreement (NDA)',
        endpoint: '/api/documents/nda',
        draftData: formData,
        documentId,
      },
    });
  };

  const selectedCategories = [
    formData.businessInfo && 'Business Information',
    formData.technicalInfo && 'Technical Information',
    formData.financialInfo && 'Financial Information',
  ]
    .filter(Boolean)
    .join(', ');

  const selectedExclusions = [
    formData.excludePublicInfo && 'Information already public',
    formData.excludePreviouslyKnown && 'Previously known information',
    formData.excludeIndependentlyDeveloped && 'Independently developed information',
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy text-white">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-primary">
            Non-Disclosure Agreement (NDA) Builder
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Complete the six guided steps to structure your NDA draft.
          </p>
        </div>
      </div>

      <FormStepper
        steps={NDA_STEPS}
        currentStep={currentStep}
        onStepSelect={goToStep}
      />

      <Card className="mt-6 space-y-6 p-6 sm:p-8">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Step {currentStep + 1}: {NDA_STEPS[currentStep].title}
          </h2>
        </div>

        {currentStep === 0 && (
          <div className="space-y-8">
            <FormSection
              title="Disclosing Party"
              description="Party sharing confidential information."
            >
              <FormField
                id="disclosingPartyName"
                name="disclosingPartyName"
                label="Disclosing party name"
                value={formData.disclosingPartyName}
                onChange={handleFieldChange}
                placeholder="Acme Tech Pvt. Ltd."
                error={errors.disclosingPartyName}
                required
              />
              <FormField
                id="disclosingPartyEmail"
                name="disclosingPartyEmail"
                label="Disclosing party email"
                type="email"
                value={formData.disclosingPartyEmail}
                onChange={handleFieldChange}
                placeholder="legal@acmetech.in"
                error={errors.disclosingPartyEmail}
                required
              />
              <FormTextarea
                id="disclosingPartyAddress"
                name="disclosingPartyAddress"
                label="Disclosing party address"
                value={formData.disclosingPartyAddress}
                onChange={handleFieldChange}
                placeholder="Registered office address in Tamil Nadu"
                error={errors.disclosingPartyAddress}
                className="sm:col-span-2"
                required
              />
            </FormSection>

            <FormSection
              title="Receiving Party"
              description="Party receiving and safeguarding confidential information."
            >
              <FormField
                id="receivingPartyName"
                name="receivingPartyName"
                label="Receiving party name"
                value={formData.receivingPartyName}
                onChange={handleFieldChange}
                placeholder="Priya Venkatesh"
                error={errors.receivingPartyName}
                required
              />
              <FormField
                id="receivingPartyEmail"
                name="receivingPartyEmail"
                label="Receiving party email"
                type="email"
                value={formData.receivingPartyEmail}
                onChange={handleFieldChange}
                placeholder="priya@example.com"
                error={errors.receivingPartyEmail}
                required
              />
              <FormTextarea
                id="receivingPartyAddress"
                name="receivingPartyAddress"
                label="Receiving party address"
                value={formData.receivingPartyAddress}
                onChange={handleFieldChange}
                placeholder="Residential or business address"
                error={errors.receivingPartyAddress}
                className="sm:col-span-2"
                required
              />
            </FormSection>
          </div>
        )}

        {currentStep === 1 && (
          <FormSection
            title="Purpose & Effective Date"
            description="Describe the business collaboration or evaluation purpose."
          >
            <FormField
              id="agreementTitle"
              name="agreementTitle"
              label="Agreement title"
              value={formData.agreementTitle}
              onChange={handleFieldChange}
              error={errors.agreementTitle}
              required
            />
            <FormField
              id="effectiveDate"
              name="effectiveDate"
              label="Effective date"
              type="date"
              value={formData.effectiveDate}
              onChange={handleFieldChange}
              error={errors.effectiveDate}
              required
            />
            <FormField
              id="businessPurpose"
              name="businessPurpose"
              label="Business purpose"
              value={formData.businessPurpose}
              onChange={handleFieldChange}
              placeholder="Software development evaluation / vendor partnership"
              error={errors.businessPurpose}
              className="sm:col-span-2"
              required
            />
            <FormTextarea
              id="projectDescription"
              name="projectDescription"
              label="Project description"
              value={formData.projectDescription}
              onChange={handleFieldChange}
              placeholder="Briefly describe the project or engagement scope"
              error={errors.projectDescription}
              className="sm:col-span-2"
              required
            />
          </FormSection>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <FormSection
              title="Scope of Confidential Information"
              description="Define what materials and categories are protected under this NDA."
            >
              <FormTextarea
                id="confidentialDefinition"
                name="confidentialDefinition"
                label="Definition of confidential information"
                value={formData.confidentialDefinition}
                onChange={handleFieldChange}
                error={errors.confidentialDefinition}
                className="sm:col-span-2"
                required
              />

              <div className="space-y-2.5 sm:col-span-2">
                <p className="text-sm font-medium text-text-primary">
                  Covered Information Categories
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { name: 'businessInfo', label: 'Business information' },
                    { name: 'technicalInfo', label: 'Technical information' },
                    { name: 'financialInfo', label: 'Financial information' },
                  ].map((item) => (
                    <label
                      key={item.name}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-bg-canvas/50 px-3.5 py-2.5 text-sm text-text-primary"
                    >
                      <input
                        type="checkbox"
                        name={item.name}
                        checked={formData[item.name]}
                        onChange={handleFieldChange}
                        className="h-4 w-4 rounded border-slate-300 text-primary-navy focus:ring-secondary-blue"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <FormTextarea
                id="otherConfidentialMaterial"
                name="otherConfidentialMaterial"
                label="Other confidential material"
                value={formData.otherConfidentialMaterial}
                onChange={handleFieldChange}
                placeholder="Customer lists, prototypes, source code, etc. (optional)"
                className="sm:col-span-2"
              />
            </FormSection>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <FormSection
              title="Obligations & Standard Exclusions"
              description="Specify confidentiality duties, permitted disclosures, and exclusions."
            >
              <FormTextarea
                id="receivingPartyObligations"
                name="receivingPartyObligations"
                label="Receiving party obligations"
                value={formData.receivingPartyObligations}
                onChange={handleFieldChange}
                error={errors.receivingPartyObligations}
                className="sm:col-span-2"
                required
              />
              <FormTextarea
                id="permittedDisclosures"
                name="permittedDisclosures"
                label="Permitted disclosures"
                value={formData.permittedDisclosures}
                onChange={handleFieldChange}
                className="sm:col-span-2"
              />

              <div className="space-y-2.5 sm:col-span-2">
                <p className="text-sm font-medium text-text-primary">
                  Excluded Information Categories
                </p>
                <div className="space-y-2">
                  {[
                    {
                      name: 'excludePublicInfo',
                      label: 'Information already public (through no fault of receiving party)',
                    },
                    {
                      name: 'excludePreviouslyKnown',
                      label: 'Previously known information prior to disclosure',
                    },
                    {
                      name: 'excludeIndependentlyDeveloped',
                      label: 'Independently developed information without use of confidential data',
                    },
                  ].map((item) => (
                    <label
                      key={item.name}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-bg-canvas/50 px-3.5 py-2.5 text-sm text-text-primary"
                    >
                      <input
                        type="checkbox"
                        name={item.name}
                        checked={formData[item.name]}
                        onChange={handleFieldChange}
                        className="h-4 w-4 rounded border-slate-300 text-primary-navy focus:ring-secondary-blue"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </FormSection>
          </div>
        )}

        {currentStep === 4 && (
          <FormSection
            title="Duration, Termination & Remedies"
            description="Set agreement validity, survival period, and material return terms."
          >
            <FormField
              id="agreementDuration"
              name="agreementDuration"
              label="Agreement duration"
              value={formData.agreementDuration}
              onChange={handleFieldChange}
              error={errors.agreementDuration}
              required
            />
            <FormField
              id="confidentialityDuration"
              name="confidentialityDuration"
              label="Confidentiality duration"
              value={formData.confidentialityDuration}
              onChange={handleFieldChange}
              error={errors.confidentialityDuration}
              required
            />
            <FormTextarea
              id="terminationConditions"
              name="terminationConditions"
              label="Termination conditions"
              value={formData.terminationConditions}
              onChange={handleFieldChange}
              error={errors.terminationConditions}
              className="sm:col-span-2"
              required
            />
            <FormTextarea
              id="returnOfMaterials"
              name="returnOfMaterials"
              label="Return of confidential materials"
              value={formData.returnOfMaterials}
              onChange={handleFieldChange}
              error={errors.returnOfMaterials}
              className="sm:col-span-2"
              required
            />
            <FormTextarea
              id="breachTerms"
              name="breachTerms"
              label="Breach-related terms"
              value={formData.breachTerms}
              onChange={handleFieldChange}
              className="sm:col-span-2"
            />
          </FormSection>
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

            <FormAlert variant="info" title="Draft Preparation Notice">
              Student project. Not legal advice. Have a lawyer check this before
              use.
            </FormAlert>

            <FormReviewCard
              title="1. Parties Information"
              onEdit={() => goToStep(0)}
              items={[
                { label: 'Disclosing Party', value: formData.disclosingPartyName },
                { label: 'Disclosing Email', value: formData.disclosingPartyEmail },
                { label: 'Disclosing Address', value: formData.disclosingPartyAddress, fullWidth: true },
                { label: 'Receiving Party', value: formData.receivingPartyName },
                { label: 'Receiving Email', value: formData.receivingPartyEmail },
                { label: 'Receiving Address', value: formData.receivingPartyAddress, fullWidth: true },
              ]}
            />

            <FormReviewCard
              title="2. Agreement Purpose"
              onEdit={() => goToStep(1)}
              items={[
                { label: 'Agreement Title', value: formData.agreementTitle },
                { label: 'Effective Date', value: formData.effectiveDate },
                { label: 'Business Purpose', value: formData.businessPurpose, fullWidth: true },
                { label: 'Project Description', value: formData.projectDescription, fullWidth: true },
              ]}
            />

            <FormReviewCard
              title="3. Confidential Information"
              onEdit={() => goToStep(2)}
              items={[
                { label: 'Definition', value: formData.confidentialDefinition, fullWidth: true },
                { label: 'Covered Categories', value: selectedCategories || 'None selected' },
                { label: 'Other Material', value: formData.otherConfidentialMaterial },
              ]}
            />

            <FormReviewCard
              title="4. Obligations & Exclusions"
              onEdit={() => goToStep(3)}
              items={[
                { label: 'Obligations', value: formData.receivingPartyObligations, fullWidth: true },
                { label: 'Permitted Disclosures', value: formData.permittedDisclosures, fullWidth: true },
                { label: 'Exclusions', value: selectedExclusions || 'None selected', fullWidth: true },
              ]}
            />

            <FormReviewCard
              title="5. Duration & Termination"
              onEdit={() => goToStep(4)}
              items={[
                { label: 'Agreement Duration', value: formData.agreementDuration },
                { label: 'Confidentiality Duration', value: formData.confidentialityDuration },
                { label: 'Termination Conditions', value: formData.terminationConditions, fullWidth: true },
                { label: 'Return of Materials', value: formData.returnOfMaterials, fullWidth: true },
                { label: 'Breach Terms', value: formData.breachTerms, fullWidth: true },
              ]}
            />
          </div>
        )}

        <FormNavigation
          currentStep={currentStep}
          totalSteps={NDA_STEPS.length}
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
