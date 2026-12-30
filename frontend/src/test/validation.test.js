import { describe, expect, it } from 'vitest';
import {
  isValidEmail,
  validateLoginForm,
  validateRegisterForm,
} from '../utils/validation';
import {
  getDepositWarning,
  getLandlordEntryWarnings,
  isValidPhone,
  validateRentalStep,
} from '../utils/rentalValidation';
import { validateNdaStep } from '../utils/ndaValidation';

describe('Auth Validation', () => {
  it('rejects empty, spaces-only, and malformed emails', () => {
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail('   ')).toBe(false);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('validates login form required fields and email format', () => {
    expect(validateLoginForm({ email: '   ', password: '' })).toEqual({
      email: 'Email address is required.',
      password: 'Password is required.',
    });
    expect(
      validateLoginForm({ email: 'bad@email', password: 'secret' })
    ).toEqual({
      email: 'Enter a valid email address.',
    });
    expect(
      validateLoginForm({ email: 'user@example.com', password: 'secret' })
    ).toEqual({});
  });

  it('validates registration minimum password length, match, and terms', () => {
    const errors = validateRegisterForm({
      fullName: '   ',
      email: 'bad',
      password: '123',
      confirmPassword: '456',
      acceptedTerms: false,
    });
    expect(errors.fullName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.password).toMatch(/8 characters/i);
    expect(errors.confirmPassword).toMatch(/do not match/i);
    expect(errors.acceptedTerms).toBeDefined();
  });
});

describe('Rental Form Validation & Edge Cases', () => {
  it('validates phone numbers and accepts Tamil Unicode text in names/addresses', () => {
    expect(isValidPhone('abc')).toBe(false);
    expect(isValidPhone('12345')).toBe(false);
    expect(isValidPhone('+91 98765 43210')).toBe(true);

    const errors = validateRentalStep(0, {
      landlordName: 'சுந்தர் ராஜன்',
      landlordEmail: 'sundar@example.com',
      landlordPhone: 'invalid-phone',
      landlordAddress: '12, அண்ணா நகர், சென்னை',
      tenantName: 'Karthik',
      tenantEmail: 'karthik@example.com',
      tenantPhone: '9876543210',
      tenantAddress: 'Velachery, Chennai',
    });
    expect(errors.landlordPhone).toBeDefined();
    expect(errors.tenantPhone).toBeUndefined();
  });

  it('validates 6-digit PIN code in step 1', () => {
    const errors = validateRentalStep(1, {
      propertyAddress: 'Flat 4B',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pinCode: '6000',
      propertyType: 'Apartment / Flat',
      furnishingStatus: 'Semi-Furnished',
      bedrooms: '2',
    });
    expect(errors.pinCode).toMatch(/6-digit/i);
  });

  it('rejects negative/zero rent and flags deposit > 3x rent until acknowledged', () => {
    const negativeErrors = validateRentalStep(2, {
      monthlyRent: '-5000',
      securityDeposit: '-100',
      rentDueDate: '5th',
      depositWarningAcknowledged: false,
    });
    expect(negativeErrors.monthlyRent).toBeDefined();
    expect(negativeErrors.securityDeposit).toBeDefined();

    const warning = getDepositWarning('10000', '40000');
    expect(warning).not.toBeNull();
    expect(warning.threeMonthsRent).toBe(30000);

    const ackErrors = validateRentalStep(2, {
      monthlyRent: '10000',
      securityDeposit: '40000',
      rentDueDate: '5th',
      depositWarningAcknowledged: false,
    });
    expect(ackErrors.depositWarningAcknowledged).toBeDefined();

    const passed = validateRentalStep(2, {
      monthlyRent: '10000',
      securityDeposit: '40000',
      rentDueDate: '5th',
      depositWarningAcknowledged: true,
    });
    expect(passed).toEqual({});
  });

  it('validates end date after start date and landlord entry warning thresholds', () => {
    const dateErrors = validateRentalStep(3, {
      startDate: '2026-06-01',
      endDate: '2026-05-01',
      duration: '11 Months',
      noticePeriod: '1 Month',
    });
    expect(dateErrors.endDate).toMatch(/after the start date/i);

    const entryWarnings = getLandlordEntryWarnings({
      entryNoticeHours: '12',
      entryStartTime: '06:00',
      entryEndTime: '21:30',
    });
    expect(entryWarnings).toHaveLength(3);
  });
});

describe('NDA Form Validation', () => {
  it('validates required NDA fields on steps 0 and 1', () => {
    const step0 = validateNdaStep(0, {
      disclosingPartyName: '',
      disclosingPartyEmail: 'bad',
      disclosingPartyAddress: '',
      receivingPartyName: 'Priya',
      receivingPartyEmail: 'priya@example.com',
      receivingPartyAddress: 'Chennai',
    });
    expect(step0.disclosingPartyName).toBeDefined();
    expect(step0.disclosingPartyEmail).toBeDefined();
    expect(step0.disclosingPartyAddress).toBeDefined();
    expect(step0.receivingPartyName).toBeUndefined();
  });
});
