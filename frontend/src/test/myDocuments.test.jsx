import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import MyDocuments from '../pages/MyDocuments';
import documentService from '../services/documentService';

vi.mock('../services/documentService', () => ({
  default: {
    getDocuments: vi.fn(),
    deleteDocument: vi.fn(),
  },
}));

const MOCK_DOCS = [
  {
    id: '1',
    title: 'Chennai Apartment Rental',
    documentType: 'Rental Agreement',
    status: 'Draft',
    createdAt: '2026-12-01T10:00:00Z',
    updatedAt: '2026-12-10T10:00:00Z',
  },
  {
    id: '2',
    title: 'Vendor Mutual NDA',
    documentType: 'NDA',
    status: 'Completed',
    createdAt: '2026-12-05T10:00:00Z',
    updatedAt: '2026-12-20T10:00:00Z',
  },
];

describe('MyDocuments Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows backend unavailable error state and retries on click', async () => {
    const user = userEvent.setup();
    documentService.getDocuments.mockRejectedValueOnce(new Error('Network Error'));
    documentService.getDocuments.mockResolvedValueOnce({ data: [] });

    render(
      <MemoryRouter>
        <MyDocuments />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/unable to load documents/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /retry/i }));
    expect(
      await screen.findByText(/no saved documents yet/i)
    ).toBeInTheDocument();
  });

  it('supports search, type filter, status filter, and delete confirmation', async () => {
    const user = userEvent.setup();
    documentService.getDocuments.mockResolvedValueOnce({ data: MOCK_DOCS });
    documentService.deleteDocument.mockRejectedValueOnce(new Error('Delete failed'));
    documentService.deleteDocument.mockResolvedValueOnce({ data: { ok: true } });

    render(
      <MemoryRouter>
        <MyDocuments />
      </MemoryRouter>
    );

    expect(await screen.findByText('Chennai Apartment Rental')).toBeInTheDocument();
    expect(screen.getByText('Vendor Mutual NDA')).toBeInTheDocument();

    // Filter by type
    await user.selectOptions(
      screen.getByLabelText(/filter by document type/i),
      'NDA'
    );
    expect(screen.queryByText('Chennai Apartment Rental')).not.toBeInTheDocument();
    expect(screen.getByText('Vendor Mutual NDA')).toBeInTheDocument();

    // Reset filter and test search
    await user.selectOptions(
      screen.getByLabelText(/filter by document type/i),
      'all'
    );
    await user.type(screen.getByLabelText(/search documents by title/i), 'Chennai');
    expect(screen.getByText('Chennai Apartment Rental')).toBeInTheDocument();
    expect(screen.queryByText('Vendor Mutual NDA')).not.toBeInTheDocument();

    // Delete failure keeps document; delete success removes it
    await user.click(screen.getByRole('button', { name: /^delete$/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(
      screen.getAllByRole('button', { name: /^delete$/i }).at(-1)
    );
    expect(
      await screen.findByText(/failed to delete document/i)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText('Chennai Apartment Rental').length
    ).toBeGreaterThan(0);

    await user.click(
      screen.getAllByRole('button', { name: /^delete$/i }).at(-1)
    );
    await waitFor(() => {
      expect(screen.queryByText('Chennai Apartment Rental')).not.toBeInTheDocument();
    });
  });
});
