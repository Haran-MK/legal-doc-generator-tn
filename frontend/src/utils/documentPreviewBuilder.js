/**
 * Canonical document representation builder for both screen preview and PDF export.
 * Preserves all entered user data, mandatory template clauses, and accepted custom clauses.
 * Never invents missing user information or includes rejected suggestions.
 */

function val(v, fallback = '[Not provided]') {
  if (v === undefined || v === null || String(v).trim() === '') {
    return fallback;
  }
  return String(v).trim();
}

export function buildCanonicalDocument({
  documentType,
  draftData,
  customClauses = [],
  documentId = null,
  createdAt = null,
}) {
  if (!draftData) return null;

  const isRental = documentType === 'Rental Agreement';

  if (isRental) {
    const mandatoryClauses = [
      {
        id: 'r-1',
        title: 'Parties and Addresses',
        text: `This Rental Agreement is prepared between Landlord ${val(draftData.landlordName)} (residing at ${val(draftData.landlordAddress)}) and Tenant ${val(draftData.tenantName)} (residing at ${val(draftData.tenantAddress)}).`,
      },
      {
        id: 'r-2',
        title: 'Premises Description',
        text: `The premises located at ${val(draftData.propertyAddress)}, ${val(draftData.city)}, ${val(draftData.district)}, ${val(draftData.state)} - ${val(draftData.pinCode)} (${val(draftData.propertyType)}, ${val(draftData.furnishingStatus)}, ${val(draftData.bedrooms)} bedroom(s))${draftData.propertyDescription ? `. Additional description: ${draftData.propertyDescription}` : ''}.`,
      },
      {
        id: 'r-3',
        title: 'Start Date and Term',
        text: `The tenancy commences on ${val(draftData.startDate)} and ends on ${val(draftData.endDate)}, for an agreed duration of ${val(draftData.duration)}.`,
      },
      {
        id: 'r-4',
        title: 'Rent and Due Date',
        text: `The monthly rent is INR ${val(draftData.monthlyRent)}, payable on or before ${val(draftData.rentDueDate)}.`,
      },
      {
        id: 'r-5',
        title: 'Other Charges',
        text: `Maintenance charges: ${val(draftData.maintenanceCharges, 'Not specified')}. Electricity charges: ${val(draftData.electricityCharges)}. Water charges: ${val(draftData.waterCharges)}.${draftData.otherCharges ? ` Other charges: ${draftData.otherCharges}.` : ''}`,
      },
      {
        id: 'r-6',
        title: 'Security Deposit and Refund',
        text: `The Tenant agrees to provide a refundable security deposit of INR ${val(draftData.securityDeposit)}, refundable upon vacating the premises subject to settlement of dues and condition of the property.`,
      },
      {
        id: 'r-7',
        title: 'Rent Increase',
        text: val(draftData.rentIncreaseTerms),
      },
      {
        id: 'r-8',
        title: 'Repairs',
        text: val(draftData.maintenanceTerms),
      },
      {
        id: 'r-9',
        title: 'Landlord Entry',
        text: `Landlord may enter the premises with ${val(draftData.entryNoticeHours)} hours prior notice between ${val(draftData.entryStartTime)} and ${val(draftData.entryEndTime)} for ${val(draftData.entryReason)}.`,
      },
      {
        id: 'r-10',
        title: 'Subletting',
        text: val(draftData.sublettingTerms),
      },
      {
        id: 'r-11',
        title: 'Notice and Termination',
        text: `Notice period: ${val(draftData.noticePeriod)}. ${val(draftData.terminationTerms)}`,
      },
      {
        id: 'r-12',
        title: 'Fittings and Fixtures',
        text: `${val(draftData.utilitiesTerms)} ${val(draftData.propertyUsageTerms)}`,
      },
      {
        id: 'r-13',
        title: 'Signatures',
        text: 'In witness whereof, the Landlord and Tenant sign this draft agreement on the date stated below.',
      },
      {
        id: 'r-14',
        title: 'Two Witnesses',
        text: 'Signed in the presence of two witnesses whose names, addresses, and signatures appear in the Witness section below.',
      },
    ];

    return {
      title: 'Residential / Commercial Rental Agreement (Draft)',
      documentType,
      documentId,
      createdAt,
      mandatoryClauses,
      customClauses: customClauses.filter((c) => c.addedByUser),
      hasWitnesses: true,
    };
  }

  const mandatoryClauses = [
    {
      id: 'n-1',
      title: 'Parties',
      text: `This Non-Disclosure Agreement is prepared between Disclosing Party ${val(draftData.disclosingPartyName)} (${val(draftData.disclosingPartyAddress)}) and Receiving Party ${val(draftData.receivingPartyName)} (${val(draftData.receivingPartyAddress)}).`,
    },
    {
      id: 'n-2',
      title: 'Purpose',
      text: `Effective Date: ${val(draftData.effectiveDate)}. Business Purpose: ${val(draftData.businessPurpose)}. Project Description: ${val(draftData.projectDescription)}.`,
    },
    {
      id: 'n-3',
      title: 'Confidential Information',
      text: `${val(draftData.confidentialDefinition)}${draftData.otherConfidentialMaterial ? ` Additional protected material: ${draftData.otherConfidentialMaterial}.` : ''}`,
    },
    {
      id: 'n-4',
      title: 'Exclusions',
      text: `Permitted disclosures: ${val(draftData.permittedDisclosures)}. Standard exclusions selected: ${[
        draftData.excludePublicInfo && 'Information already public',
        draftData.excludePreviouslyKnown && 'Previously known information',
        draftData.excludeIndependentlyDeveloped && 'Independently developed information',
      ]
        .filter(Boolean)
        .join('; ') || 'None selected'}.`,
    },
    {
      id: 'n-5',
      title: 'Receiving Party Obligations',
      text: val(draftData.receivingPartyObligations),
    },
    {
      id: 'n-6',
      title: 'Duration',
      text: `Agreement Duration: ${val(draftData.agreementDuration)}. Confidentiality Survival Duration: ${val(draftData.confidentialityDuration)}.`,
    },
    {
      id: 'n-7',
      title: 'Return of Materials',
      text: val(draftData.returnOfMaterials),
    },
    {
      id: 'n-8',
      title: 'Breach Provisions',
      text: val(draftData.breachTerms),
    },
    {
      id: 'n-9',
      title: 'Governing Law and Courts',
      text: 'This draft agreement is intended to be governed by applicable laws in India with jurisdiction as agreed by the parties.',
    },
    {
      id: 'n-10',
      title: 'Signatures',
      text: 'In witness whereof, the Disclosing Party and Receiving Party sign this draft agreement below.',
    },
  ];

  return {
    title: val(draftData.agreementTitle, 'Non-Disclosure Agreement (Draft)'),
    documentType,
    documentId,
    createdAt,
    mandatoryClauses,
    customClauses: customClauses.filter((c) => c.addedByUser),
    hasWitnesses: false,
  };
}
