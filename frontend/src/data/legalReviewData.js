/**
 * Required template clause categories and clearly labelled mock UI fixtures
 * for Phase 6 (Legal Review & AI Assistance).
 * Real AI responses and retrieved sources will come from the backend in a later phase.
 */

export const RENTAL_MANDATORY_CLAUSES = [
  {
    id: 'rental-1',
    title: 'Landlord and tenant details',
    text: 'Identifies the full legal names, contact details, and residential addresses of both the Landlord and the Tenant.',
  },
  {
    id: 'rental-2',
    title: 'Premises description',
    text: 'Describes the leased property address, city, district, state (Tamil Nadu), PIN code, property type, and furnishing status.',
  },
  {
    id: 'rental-3',
    title: 'Start date and agreement term',
    text: 'Specifies the commencement date, end date, and total agreed duration of the tenancy.',
  },
  {
    id: 'rental-4',
    title: 'Rent and payment due date',
    text: 'States the monthly rent amount in INR and the monthly due date by which rent is payable.',
  },
  {
    id: 'rental-5',
    title: 'Other charges',
    text: 'Covers maintenance, electricity, water, and any other recurring charges agreed between the parties.',
  },
  {
    id: 'rental-6',
    title: 'Security deposit and refund',
    text: 'Records the refundable security deposit amount and conditions for refund upon vacating the premises.',
  },
  {
    id: 'rental-7',
    title: 'Rent increase',
    text: 'Outlines any mutually agreed rent revision or renewal increase terms.',
  },
  {
    id: 'rental-8',
    title: 'Repairs',
    text: 'Allocates responsibility for routine day-to-day maintenance versus major structural repairs.',
  },
  {
    id: 'rental-9',
    title: 'Landlord entry',
    text: 'Defines prior notice hours, permitted entry hours, and valid reasons for landlord inspection or maintenance.',
  },
  {
    id: 'rental-10',
    title: 'Subletting',
    text: 'States whether subletting or assigning the premises to a third party is restricted without written consent.',
  },
  {
    id: 'rental-11',
    title: 'Notice and termination',
    text: 'Specifies the written notice period and conditions under which either party may terminate the agreement.',
  },
  {
    id: 'rental-12',
    title: 'Fittings and fixtures',
    text: 'References the fixtures, fittings, or appliances provided with the premises at handover.',
  },
  {
    id: 'rental-13',
    title: 'Signatures',
    text: 'Provides signature blocks and execution date for both Landlord and Tenant.',
  },
  {
    id: 'rental-14',
    title: 'Two witnesses',
    text: 'Provides name, address, and signature lines for two witnesses to attest the agreement.',
  },
];

export const NDA_MANDATORY_CLAUSES = [
  {
    id: 'nda-1',
    title: 'Parties',
    text: 'Identifies the Disclosing Party and the Receiving Party with their contact and address details.',
  },
  {
    id: 'nda-2',
    title: 'Purpose',
    text: 'States the business purpose, project scope, and effective date for sharing confidential information.',
  },
  {
    id: 'nda-3',
    title: 'Confidential information',
    text: 'Defines the scope and categories (business, technical, financial, or other) of protected information.',
  },
  {
    id: 'nda-4',
    title: 'Information exclusions',
    text: 'Lists standard exclusions such as information already public, previously known, or independently developed.',
  },
  {
    id: 'nda-5',
    title: 'Receiving party duties',
    text: 'Sets out the duty of care, access restrictions, and permitted disclosures required of the Receiving Party.',
  },
  {
    id: 'nda-6',
    title: 'Confidentiality duration',
    text: 'Specifies the agreement duration and how long confidentiality obligations survive after termination.',
  },
  {
    id: 'nda-7',
    title: 'Return of materials',
    text: 'Requires the return or destruction of confidential documents and materials upon termination or request.',
  },
  {
    id: 'nda-8',
    title: 'Breach provisions',
    text: 'Describes remedies available in the event of unauthorized disclosure or breach of confidentiality.',
  },
  {
    id: 'nda-9',
    title: 'Governing law and courts',
    text: 'Identifies the applicable jurisdiction and courts for resolving disputes under the agreement.',
  },
  {
    id: 'nda-10',
    title: 'Signatures',
    text: 'Provides execution blocks for authorized signatories of both parties.',
  },
];

/**
 * Mock UI fixture for Explain Clause (max 3 sentences).
 */
export function getMockClauseExplanation(clause) {
  if (!clause) return null;

  if (clause.id === 'rental-12' || clause.id === 'nda-9') {
    return {
      isMock: true,
      insufficientEvidence: true,
      explanation:
        'Insufficient retrieved reference material is available in the mock preview to provide a jurisdiction-specific summary for this clause.',
      sources: [],
    };
  }

  return {
    isMock: true,
    insufficientEvidence: false,
    explanation: `This clause covers "${clause.title}" so both parties have a clear written record of their agreed expectations. It helps reduce ambiguity by stating the core terms upfront before the document is finalized. Have a qualified lawyer review the exact wording for your situation before signing.`,
    sources: [
      {
        id: 'mock-src-1',
        title: 'Mock Template Reference (UI Preview)',
        excerpt: `Standard ${clause.title.toLowerCase()} structure used in draft preparation.`,
      },
    ],
  };
}

/**
 * Mock UI fixture for Custom Clause Suggestion.
 */
export function getMockCustomClauseSuggestion(promptText) {
  const cleaned = promptText.trim();
  return {
    isMock: true,
    title: 'Additional Agreed Condition (Mock Suggestion)',
    text: `Both parties mutually agree to the following additional condition: ${cleaned.endsWith('.') ? cleaned : `${cleaned}.`}`,
    explanation:
      'This proposed wording captures your requested condition in plain language for review.',
    limitations:
      'Mock UI suggestion only — not generated by live AI and not legal advice. Review carefully and consult a lawyer before including.',
    sources: [],
  };
}
