import { ArrowRight, CheckCircle2, FileText, Scale, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

/**
 * Hero section introducing LegalDocs TN with primary CTAs and a structured document preview visual.
 */
export default function HeroSection() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="border-b border-slate-200 bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary-blue/20 bg-primary-navy/5 px-3.5 py-1.5 text-xs font-semibold text-primary-navy">
            <Scale className="h-3.5 w-3.5 text-secondary-blue" aria-hidden="true" />
            <span>Tamil Nadu Legal Document Preparation</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Create Legal Documents with Confidence
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Prepare Rental Agreements and Non-Disclosure Agreements through
            guided forms, clear clause explanations and document previews.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToSection('documents')}
            >
              <span>Create a Document</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('features')}
            >
              Explore Features
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5" aria-hidden="true">
          <Card className="border-slate-200/90 bg-bg-canvas/60 p-5 shadow-md sm:p-6">
            <div className="rounded-lg border border-slate-200 bg-surface p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-navy text-white">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      Agreement Outline
                    </p>
                    <p className="text-xs text-text-secondary">
                      Structured Clause Checklist
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Draft Ready
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  'Party & Identity Details',
                  'Property / Confidentiality Scope',
                  'Duration, Notice & Termination',
                  'Clause Review & Preview',
                ].map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-lg border border-slate-100 bg-bg-canvas/70 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      <span className="text-sm font-medium text-text-primary">
                        {item}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-text-secondary">
                      Step {idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
