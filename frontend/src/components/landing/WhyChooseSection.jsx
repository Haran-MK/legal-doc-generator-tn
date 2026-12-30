import { BookOpen, FolderKanban, ListChecks, Workflow } from 'lucide-react';
import Card from '../ui/Card';

const HIGHLIGHTS = [
  {
    title: 'Easy guided workflow.',
    description:
      'Clear prompts walk you through every required field in logical order.',
    icon: Workflow,
  },
  {
    title: 'Understandable legal clauses.',
    description:
      'Plain-language summaries help you follow what each clause is intended to cover.',
    icon: BookOpen,
  },
  {
    title: 'Document organization.',
    description:
      'Keep your prepared drafts and revisions neatly organized in one workspace.',
    icon: FolderKanban,
  },
  {
    title: 'Clear review process.',
    description:
      'Dedicated review and preview steps make it easy to spot missing details before use.',
    icon: ListChecks,
  },
];

/**
 * Value proposition highlights for LegalDocs TN.
 */
export default function WhyChooseSection() {
  return (
    <section className="border-t border-slate-200 bg-surface py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Why Choose LegalDocs TN
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Designed to make legal document preparation structured, transparent,
            and easy to review.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-navy/10 text-primary-navy">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
