import { describe, expect, it } from 'vitest';
import { buildCanonicalDocument } from '../utils/documentPreviewBuilder';

describe('documentPreviewBuilder', () => {
  it('returns null when no draftData is provided', () => {
    expect(
      buildCanonicalDocument({ documentType: 'Rental Agreement', draftData: null })
    ).toBeNull();
  });

  it('builds 14 mandatory clauses and witnesses for Rental Agreement', () => {
    const doc = buildCanonicalDocument({
      documentType: 'Rental Agreement',
      draftData: {
        landlordName: 'Sundar',
        tenantName: 'Karthik',
        monthlyRent: '15000',
        securityDeposit: '45000',
      },
      customClauses: [
        { id: 'c1', title: 'No Pets', text: 'No pets allowed.', addedByUser: true },
        { id: 'c2', title: 'Unaccepted', text: 'Should not appear', addedByUser: false },
      ],
    });

    expect(doc.mandatoryClauses).toHaveLength(14);
    expect(doc.hasWitnesses).toBe(true);
    expect(doc.customClauses).toHaveLength(1);
    expect(doc.customClauses[0].title).toBe('No Pets');
    expect(doc.documentId).toBeNull();
  });

  it('builds 10 mandatory clauses without witnesses for NDA', () => {
    const doc = buildCanonicalDocument({
      documentType: 'Non-Disclosure Agreement (NDA)',
      draftData: {
        agreementTitle: 'Project X NDA',
        disclosingPartyName: 'Acme Pvt Ltd',
        receivingPartyName: 'Priya',
      },
    });

    expect(doc.title).toBe('Project X NDA');
    expect(doc.mandatoryClauses).toHaveLength(10);
    expect(doc.hasWitnesses).toBe(false);
  });
});
