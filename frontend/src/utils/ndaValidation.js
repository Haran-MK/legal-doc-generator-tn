import { isValidEmail } from './validation';

/**
 * Step-by-step validation for the 6-step Non-Disclosure Agreement (NDA) form.
 */
export function validateNdaStep(stepIndex, data) {
  const errors = {};

  if (stepIndex === 0) {
    if (!data.disclosingPartyName.trim()) {
      errors.disclosingPartyName = 'Disclosing party name is required.';
    }
    if (!data.disclosingPartyEmail.trim()) {
      errors.disclosingPartyEmail = 'Disclosing party email is required.';
    } else if (!isValidEmail(data.disclosingPartyEmail)) {
      errors.disclosingPartyEmail = 'Enter a valid disclosing party email address.';
    }
    if (!data.disclosingPartyAddress.trim()) {
      errors.disclosingPartyAddress = 'Disclosing party address is required.';
    }

    if (!data.receivingPartyName.trim()) {
      errors.receivingPartyName = 'Receiving party name is required.';
    }
    if (!data.receivingPartyEmail.trim()) {
      errors.receivingPartyEmail = 'Receiving party email is required.';
    } else if (!isValidEmail(data.receivingPartyEmail)) {
      errors.receivingPartyEmail = 'Enter a valid receiving party email address.';
    }
    if (!data.receivingPartyAddress.trim()) {
      errors.receivingPartyAddress = 'Receiving party address is required.';
    }
  }

  if (stepIndex === 1) {
    if (!data.agreementTitle.trim()) errors.agreementTitle = 'Agreement title is required.';
    if (!data.businessPurpose.trim()) errors.businessPurpose = 'Business purpose is required.';
    if (!data.projectDescription.trim()) {
      errors.projectDescription = 'Project description is required.';
    }
    if (!data.effectiveDate) errors.effectiveDate = 'Effective date is required.';
  }

  if (stepIndex === 2) {
    if (!data.confidentialDefinition.trim()) {
      errors.confidentialDefinition =
        'Definition of confidential information is required.';
    }
  }

  if (stepIndex === 3) {
    if (!data.receivingPartyObligations.trim()) {
      errors.receivingPartyObligations =
        'Receiving party obligations are required.';
    }
  }

  if (stepIndex === 4) {
    if (!data.agreementDuration.trim()) {
      errors.agreementDuration = 'Agreement duration is required.';
    }
    if (!data.confidentialityDuration.trim()) {
      errors.confidentialityDuration = 'Confidentiality duration is required.';
    }
    if (!data.terminationConditions.trim()) {
      errors.terminationConditions = 'Termination conditions are required.';
    }
    if (!data.returnOfMaterials.trim()) {
      errors.returnOfMaterials = 'Return of confidential materials terms are required.';
    }
  }

  return errors;
}
