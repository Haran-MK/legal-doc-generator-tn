import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Bot, PlusCircle, Trash2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ClauseExplanation from '../components/legal-review/ClauseExplanation';
import ClauseSelector from '../components/legal-review/ClauseSelector';
import ClauseSuggestionCard from '../components/legal-review/ClauseSuggestionCard';
import CustomClauseForm from '../components/legal-review/CustomClauseForm';
import LegalWarningCard from '../components/legal-review/LegalWarningCard';
import {
  getMockClauseExplanation,
  getMockCustomClauseSuggestion,
  NDA_MANDATORY_CLAUSES,
  RENTAL_MANDATORY_CLAUSES,
} from '../data/legalReviewData';
import aiService from '../services/aiService';

export default function AIHelp() {
  const location = useLocation();
  const incomingType = location.state?.documentType;
  const draftData = location.state?.draftData || null;

  const [selectedType, setSelectedType] = useState(
    incomingType || 'Rental Agreement'
  );
  const activeType = incomingType || selectedType;
  const mandatoryClauses =
    activeType === 'Rental Agreement'
      ? RENTAL_MANDATORY_CLAUSES
      : NDA_MANDATORY_CLAUSES;

  const [selectedClause, setSelectedClause] = useState(mandatoryClauses[0]);
  const [explanationResult, setExplanationResult] = useState(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const [proposedSuggestion, setProposedSuggestion] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [acceptedClauses, setAcceptedClauses] = useState(
    location.state?.customClauses || []
  );
  const [feedbackNotice, setFeedbackNotice] = useState(null);

  const handleSwitchType = (nextType) => {
    setSelectedType(nextType);
    const nextList =
      nextType === 'Rental Agreement'
        ? RENTAL_MANDATORY_CLAUSES
        : NDA_MANDATORY_CLAUSES;
    setSelectedClause(nextList[0]);
    setExplanationResult(null);
  };

  const handleSelectClause = (clause) => {
    setSelectedClause(clause);
    setExplanationResult(null);
  };

  const handleExplainClause = async (clause) => {
    setIsExplaining(true);
    setExplanationResult(null);
    try {
      const response = await aiService.explainClause({
        documentType: activeType,
        clauseId: clause.id,
        clauseTitle: clause.title,
        clauseText: clause.text,
      });
      if (response?.data) {
        setExplanationResult(response.data);
      } else {
        setExplanationResult(getMockClauseExplanation(clause));
      }
    } catch {
      // Backend AI service not connected yet — display clearly labelled mock fixture
      setExplanationResult(getMockClauseExplanation(clause));
    } finally {
      setIsExplaining(false);
    }
  };

  const handleGenerateSuggestion = async (promptText) => {
    setIsGenerating(true);
    setProposedSuggestion(null);
    setFeedbackNotice(null);
    try {
      const response = await aiService.draftCustomClause({
        documentType: activeType,
        instruction: promptText,
      });
      if (response?.data) {
        setProposedSuggestion(response.data);
      } else {
        setProposedSuggestion(getMockCustomClauseSuggestion(promptText));
      }
    } catch {
      // Backend AI service not connected yet — display clearly labelled mock fixture
      setProposedSuggestion(getMockCustomClauseSuggestion(promptText));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAcceptClause = (suggestion) => {
    const newCustomClause = {
      id: `custom-${Date.now()}`,
      title: suggestion.title.replace(' (Mock Suggestion)', ''),
      text: suggestion.text,
      addedByUser: true,
    };
    setAcceptedClauses((prev) => [...prev, newCustomClause]);
    setProposedSuggestion(null);
    setSelectedClause(newCustomClause);
    setExplanationResult(null);
    setFeedbackNotice({
      variant: 'info',
      title: 'Custom Clause Added',
      message:
        'The optional clause was accepted and marked as "Added by user". Original mandatory clauses remain unchanged.',
    });
  };

  const handleRejectClause = () => {
    setProposedSuggestion(null);
    setFeedbackNotice({
      variant: 'info',
      title: 'Suggestion Rejected',
      message:
        'The proposed optional clause was discarded and not added to your document.',
    });
  };

  const handleRemoveCustomClause = (id) => {
    setAcceptedClauses((prev) => prev.filter((item) => item.id !== id));
    if (selectedClause?.id === id) {
      setSelectedClause(mandatoryClauses[0]);
      setExplanationResult(null);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy text-white">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              AI Clause Assistance
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Inspect mandatory template clauses, request plain-language
              explanations, and optionally propose custom conditions.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!incomingType && (
            <div className="inline-flex rounded-lg border border-slate-200 bg-surface p-1">
              {['Rental Agreement', 'Non-Disclosure Agreement (NDA)'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleSwitchType(type)}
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

          <Link
            to="/review"
            state={{
              documentType: activeType,
              draftData,
              customClauses: acceptedClauses,
            }}
          >
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Review</span>
            </Button>
          </Link>

          <Link
            to="/preview"
            state={{
              documentType: activeType,
              draftData,
              customClauses: acceptedClauses,
            }}
          >
            <Button variant="primary" size="sm">
              <span>Document Preview</span>
            </Button>
          </Link>
        </div>
      </div>

      <div className="mb-6">
        <LegalWarningCard variant="warning" title="Important Notice">
          Student project. Not legal advice. AI explanations and mock fixtures
          are for informational review only — have a lawyer check this before
          use.
        </LegalWarningCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ClauseSelector
            mandatoryClauses={mandatoryClauses}
            customClauses={acceptedClauses}
            selectedClauseId={selectedClause?.id}
            onSelectClause={handleSelectClause}
          />
        </div>

        <div className="space-y-6 lg:col-span-8">
          <ClauseExplanation
            clause={selectedClause}
            isCustom={Boolean(selectedClause?.addedByUser)}
            explanationResult={explanationResult}
            isLoading={isExplaining}
            onExplain={handleExplainClause}
          />

          <CustomClauseForm
            isLoading={isGenerating}
            onGenerate={handleGenerateSuggestion}
          />

          {feedbackNotice && (
            <LegalWarningCard
              variant={feedbackNotice.variant}
              title={feedbackNotice.title}
            >
              {feedbackNotice.message}
            </LegalWarningCard>
          )}

          <ClauseSuggestionCard
            suggestion={proposedSuggestion}
            onAccept={handleAcceptClause}
            onReject={handleRejectClause}
          />

          {acceptedClauses.length > 0 && (
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-text-primary">
                  Accepted Optional Clauses
                </h2>
                <span className="text-xs text-text-secondary">
                  {acceptedClauses.length} accepted
                </span>
              </div>

              <ul className="space-y-2.5">
                {acceptedClauses.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-secondary-blue/30 bg-secondary-blue/5 p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <PlusCircle
                          className="h-4 w-4 shrink-0 text-secondary-blue"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-text-primary">
                          {item.title}
                        </span>
                        <span className="rounded-full bg-secondary-blue/15 px-2.5 py-0.5 text-[11px] font-medium text-secondary-blue">
                          Added by user
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {item.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveCustomClause(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="rounded-md p-1.5 text-text-secondary transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
