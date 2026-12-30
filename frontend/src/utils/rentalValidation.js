import { isValidEmail } from './validation';

/**
 * Validate phone number format (allows digits, spaces, +, -, parentheses; 10-15 digits).
 */
export function isValidPhone(phone) {
  const cleaned = String(phone).trim();
  if (!/^[+\d\s()-]+$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Check whether the entered security deposit exceeds three months of rent
 * (per the project brief's stated three-month reference).
 */
export function getDepositWarning(monthlyRent, securityDeposit) {
  const rent = Number(monthlyRent);
  const deposit = Number(securityDeposit);
  if (!Number.isFinite(rent) || !Number.isFinite(deposit) || rent <= 0) {
    return null;
  }
  const threeMonthsRent = rent * 3;
  if (deposit > threeMonthsRent) {
    return {
      threeMonthsRent,
      message: `The entered security deposit (₹${deposit.toLocaleString('en-IN')}) exceeds three months of rent (₹${threeMonthsRent.toLocaleString('en-IN')}), which is the reference limit stated in the project brief.`,
    };
  }
  return null;
}

/**
 * Check whether landlord entry conditions conflict with the project brief's
 * stated 24-hour notice and 7 AM–8 PM (07:00–20:00) window.
 */
export function getLandlordEntryWarnings({
  entryNoticeHours,
  entryStartTime,
  entryEndTime,
}) {
  const warnings = [];
  const hours = Number(entryNoticeHours);

  if (entryNoticeHours !== '' && Number.isFinite(hours) && hours < 24) {
    warnings.push(
      `Notice period (${hours} hours) is below the 24-hour notice reference stated in the project brief.`
    );
  }

  if (entryStartTime && entryStartTime < '07:00') {
    warnings.push(
      `Entry start time (${entryStartTime}) is earlier than the 7:00 AM (07:00) reference window.`
    );
  }

  if (entryEndTime && entryEndTime > '20:00') {
    warnings.push(
      `Entry end time (${entryEndTime}) is later than the 8:00 PM (20:00) reference window.`
    );
  }

  return warnings;
}

/**
 * Step-by-step validation for the 6-step Rental Agreement form.
 */
export function validateRentalStep(stepIndex, data) {
  const errors = {};

  if (stepIndex === 0) {
    if (!data.landlordName.trim()) errors.landlordName = 'Landlord full name is required.';
    if (!data.landlordEmail.trim()) {
      errors.landlordEmail = 'Landlord email is required.';
    } else if (!isValidEmail(data.landlordEmail)) {
      errors.landlordEmail = 'Enter a valid landlord email address.';
    }
    if (!data.landlordPhone.trim()) {
      errors.landlordPhone = 'Landlord phone number is required.';
    } else if (!isValidPhone(data.landlordPhone)) {
      errors.landlordPhone = 'Enter a valid 10-digit phone number.';
    }
    if (!data.landlordAddress.trim()) errors.landlordAddress = 'Landlord residential address is required.';

    if (!data.tenantName.trim()) errors.tenantName = 'Tenant full name is required.';
    if (!data.tenantEmail.trim()) {
      errors.tenantEmail = 'Tenant email is required.';
    } else if (!isValidEmail(data.tenantEmail)) {
      errors.tenantEmail = 'Enter a valid tenant email address.';
    }
    if (!data.tenantPhone.trim()) {
      errors.tenantPhone = 'Tenant phone number is required.';
    } else if (!isValidPhone(data.tenantPhone)) {
      errors.tenantPhone = 'Enter a valid 10-digit phone number.';
    }
    if (!data.tenantAddress.trim()) errors.tenantAddress = 'Tenant residential address is required.';
  }

  if (stepIndex === 1) {
    if (!data.propertyAddress.trim()) errors.propertyAddress = 'Property address is required.';
    if (!data.city.trim()) errors.city = 'City is required.';
    if (!data.district.trim()) errors.district = 'District is required.';
    if (!data.state.trim()) errors.state = 'State is required.';
    if (!data.pinCode.trim()) {
      errors.pinCode = 'PIN code is required.';
    } else if (!/^\d{6}$/.test(data.pinCode.trim())) {
      errors.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    if (!data.propertyType) errors.propertyType = 'Select a property type.';
    if (!data.furnishingStatus) errors.furnishingStatus = 'Select furnishing status.';
    if (data.bedrooms === '' || Number(data.bedrooms) < 0) {
      errors.bedrooms = 'Enter the number of bedrooms.';
    }
  }

  if (stepIndex === 2) {
    const rent = Number(data.monthlyRent);
    const deposit = Number(data.securityDeposit);

    if (data.monthlyRent === '' || !Number.isFinite(rent) || rent <= 0) {
      errors.monthlyRent = 'Enter a valid monthly rent greater than 0.';
    }
    if (data.securityDeposit === '' || !Number.isFinite(deposit) || deposit < 0) {
      errors.securityDeposit = 'Enter a valid security deposit amount.';
    }
    if (!data.rentDueDate.trim()) {
      errors.rentDueDate = 'Rent payment due date is required.';
    }

    const depositWarning = getDepositWarning(data.monthlyRent, data.securityDeposit);
    if (depositWarning && !data.depositWarningAcknowledged) {
      errors.depositWarningAcknowledged =
        'Please acknowledge that both parties agree to the entered security deposit amount.';
    }
  }

  if (stepIndex === 3) {
    if (!data.startDate) errors.startDate = 'Agreement start date is required.';
    if (!data.endDate) {
      errors.endDate = 'Agreement end date is required.';
    } else if (data.startDate && data.endDate <= data.startDate) {
      errors.endDate = 'Agreement end date must be after the start date.';
    }
    if (!data.duration.trim()) errors.duration = 'Agreement duration is required.';
    if (!data.noticePeriod.trim()) errors.noticePeriod = 'Notice period is required.';
  }

  if (stepIndex === 4) {
    if (data.entryNoticeHours === '' || Number(data.entryNoticeHours) < 0) {
      errors.entryNoticeHours = 'Enter landlord entry notice hours.';
    }
    if (!data.entryStartTime) errors.entryStartTime = 'Entry start time is required.';
    if (!data.entryEndTime) {
      errors.entryEndTime = 'Entry end time is required.';
    } else if (data.entryStartTime && data.entryEndTime <= data.entryStartTime) {
      errors.entryEndTime = 'Entry end time must be after start time.';
    }
    if (!data.entryReason.trim()) errors.entryReason = 'Reason for entry is required.';
  }

  return errors;
}
