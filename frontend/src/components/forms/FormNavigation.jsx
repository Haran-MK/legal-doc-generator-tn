import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Step navigation footer supporting Previous, Next, Save Draft, and Final Continue actions.
 */
export default function FormNavigation({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  onSaveDraft,
  onContinue,
  continueLabel = 'Continue to Review',
}) {
  const isFirst = currentStep === 0;
  const isLast = currentStep === totalSteps - 1;

  return (
    <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
      <div>
        {!isFirst && (
          <Button
            type="button"
            variant="outline"
            onClick={onPrev}
            className="w-full sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        {isLast ? (
          <>
            {onSaveDraft && (
              <Button
                type="button"
                variant="outline"
                onClick={onSaveDraft}
                className="w-full sm:w-auto"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Save Draft</span>
              </Button>
            )}
            <Button
              type="button"
              variant="primary"
              onClick={onContinue}
              className="w-full sm:w-auto"
            >
              <span>{continueLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </>
        ) : (
          <Button
            type="button"
            variant="primary"
            onClick={onNext}
            className="w-full sm:w-auto"
          >
            <span>Next Step</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
