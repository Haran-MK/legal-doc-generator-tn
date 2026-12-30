import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import RentalForm from '../pages/RentalForm';
import AIHelp from '../pages/AIHelp';
import Preview from '../pages/Preview';
import aiService from '../services/aiService';
import documentService from '../services/documentService';

vi.mock('../services/aiService', () => ({
  default: {
    explainClause: vi.fn(),
    draftCustomClause: vi.fn(),
  },
}));

vi.mock('../services/documentService', () => ({
  default: {
    downloadDocumentPdf: vi.fn(),
  },
}));

describe('Multi-Step Forms, AI Assistance & Preview', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('preserves RentalForm step 1 data across Next and Previous navigation', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <RentalForm />
      </MemoryRouter>
    );

    // Next blocked on empty fields
    await user.click(screen.getByRole('button', { name: /next step/i }));
    expect(screen.getByText(/landlord full name is required/i)).toBeInTheDocument();

    // Fill Step 1
    const textboxes = screen.getAllByRole('textbox');
    // Landlord: Name, Email, Phone, Address; Tenant: Name, Email, Phone, Address
    await user.type(textboxes[0], 'Sundar Rajan');
    await user.type(textboxes[1], 'sundar@example.com');
    await user.type(textboxes[2], '9876543210');
    await user.type(textboxes[3], '12 Anna Nagar, Chennai');
    await user.type(textboxes[4], 'Karthik S');
    await user.type(textboxes[5], 'karthik@example.com');
    await user.type(textboxes[6], '9123456789');
    await user.type(textboxes[7], '45 Velachery, Chennai');

    await user.click(screen.getByRole('button', { name: /next step/i }));
    expect(screen.getByText(/step 2: property information/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /previous/i }));
    expect(screen.getByDisplayValue('Sundar Rajan')).toBeInTheDocument();
  });

  it('supports Explain Clause mock fallback and Accept/Reject custom clause in AIHelp', async () => {
    const user = userEvent.setup();
    aiService.explainClause.mockRejectedValueOnce(new Error('Offline'));
    aiService.draftCustomClause.mockRejectedValueOnce(new Error('Offline'));

    render(
      <MemoryRouter>
        <AIHelp />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /explain clause/i }));
    expect(
      await screen.findByText(/mock fixture \(backend ai not connected\)/i)
    ).toBeInTheDocument();

    await user.type(
      screen.getByLabelText(/what additional condition would you like to include/i),
      'No pets allowed on the premises'
    );
    await user.click(screen.getByRole('button', { name: /generate suggestion/i }));

    expect(
      await screen.findByText(/proposed optional clause/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /accept clause/i }));
    expect(screen.getByText(/accepted optional clauses/i)).toBeInTheDocument();
    expect(screen.getAllByText(/added by user/i).length).toBeGreaterThan(0);
  });

  it('shows empty state on Preview without draftData and handles PDF error with draftData', async () => {
    const user = userEvent.setup();
    documentService.downloadDocumentPdf.mockRejectedValueOnce(
      new Error('Offline')
    );

    const { unmount } = render(
      <MemoryRouter>
        <Preview />
      </MemoryRouter>
    );
    expect(screen.getByText(/no document draft loaded/i)).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/preview',
            state: {
              documentType: 'Rental Agreement',
              draftData: {
                landlordName: 'Sundar',
                tenantName: 'Karthik',
                monthlyRent: '15000',
                securityDeposit: '30000',
              },
              customClauses: [],
            },
          },
        ]}
      >
        <Preview />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/student project\. not legal advice/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/witness 1/i)).toBeInTheDocument();
    expect(screen.getByText(/witness 2/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /download pdf/i }));
    expect(
      await screen.findByText(/backend pdf generation service/i)
    ).toBeInTheDocument();
  });
});
