import { Check } from 'lucide-react';

/**
 * Multi-step progress indicator with desktop step bar and compact mobile header.
 */
export default function FormStepper({ steps, currentStep, onStepSelect }) {
  const activeStep = steps[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="rounded-xl border border-slate-200 bg-surface p-4 shadow-sm sm:p-6">
      {/* Mobile compact stepper */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between text-xs font-medium text-text-secondary">
          <span>
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="font-semibold text-primary-navy">
            {activeStep?.title}
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-primary-navy transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Desktop full stepper */}
      <nav aria-label="Form progress" className="hidden lg:block">
        <ol className="grid grid-cols-6 gap-2">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const canClick = index < currentStep && typeof onStepSelect === 'function';

            return (
              <li key={step.id} className="relative">
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && onStepSelect(index)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue ${
                    isCurrent
                      ? 'border-primary-navy bg-primary-navy/5 text-primary-navy'
                      : isCompleted
                        ? 'border-success/30 bg-success/5 text-text-primary hover:bg-success/10'
                        : 'cursor-default border-slate-200 bg-bg-canvas/50 text-text-secondary'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      isCurrent
                        ? 'bg-primary-navy text-white'
                        : isCompleted
                          ? 'bg-success text-white'
                          : 'bg-slate-200 text-text-secondary'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="truncate text-xs font-semibold">
                    {step.shortTitle || step.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
