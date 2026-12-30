import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileSearch, Pencil } from 'lucide-react';
import Button from '../components/ui/Button';
import ClauseChecklist from '../components/legal-review/ClauseChecklist';
import DocumentSummary from '../components/legal-review/DocumentSummary';
import ValidationSummary from '../components/legal-review/ValidationSummary';
import {
  NDA_MANDATORY_CLAUSES,
  RENTAL_MANDATORY_CLAUSES,
} from '../data/legalReviewData';

export default function Review() {
  const location = useLocation();
  const navigate = useNavigate();

  const incomingType = location.state?.documentType;
  const draftData = location.state?.draftData || null;
  const customClauses = location.state?.customClauses || [];

  const [selectedType, setSelectedType] = useState(
    incomingType || 'Rental Agreement'
  );

  const activeType = incomingType || selectedType;
  const isRental = activeType === 'Rental Agreement';
  const mandatoryClauses = isRental
    ? RENTAL_MANDATORY_CLAUSES
    : NDA_MANDATORY_CLAUSES;
  const editRoute = isRental ? '/rental-form' : '/nda-form';

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy text-white">
            <FileSearch className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              Document Review
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Inspect your draft summary, required template clause checklist, and
              review notices.
            </p>
          </div>
        </div>

        {!incomingType && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-surface p-1">
            {['Rental Agreement', 'Non-Disclosure Agreement (NDA)'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeType === type
                    ? 'bg-primary-navy text-white'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {type === 'Rental Agreement' ? 'Rental' : 'NDA'}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        <DocumentSummary documentType={activeType} draftData={draftData} />
        <ValidationSummary documentType={activeType} draftData={draftData} />
        <ClauseChecklist
          mandatoryClauses={mandatoryClauses}
          customClauses={customClauses}
        />

        <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link to="/dashboard">
              <Button variant="outline" className="w-full sm:w-auto">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Dashboard</span>
              </Button>
            </Link>
            <Link to={editRoute}>
              <Button variant="outline" className="w-full sm:w-auto">
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>Edit Document</span>
              </Button>
            </Link>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="outline"
              onClick={() =>
                navigate('/preview', {
                  state: {
                    documentType: activeType,
                    draftData,
                    customClauses,
                  },
                })
              }
            >
              <span>Preview Document</span>
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                navigate('/ai-help', {
                  state: {
                    documentType: activeType,
                    draftData,
                    customClauses,
                  },
                })
              }
            >
              <span>Continue to Clause Review</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
