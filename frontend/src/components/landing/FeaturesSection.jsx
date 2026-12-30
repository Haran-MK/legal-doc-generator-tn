import { Bot, ClipboardList, FileDown, Scale } from 'lucide-react';
import Card from '../ui/Card';

const FEATURES = [
  {
    title: 'Guided Document Creation',
    description:
      'Step-by-step structured forms capture every required detail cleanly without overwhelming legal jargon.',
    icon: ClipboardList,
  },
  {
    title: 'Tamil Nadu Rule Checks',
    description:
      'Built-in prompts and checklist reminders aligned with common Tamil Nadu documentation practices.',
    icon: Scale,
  },
  {
    title: 'AI Clause Assistance',
    description:
      'Clear, plain-language explanations of standard clauses so you understand what each section covers.',
    icon: Bot,
  },
  {
    title: 'PDF Preview and Download',
    description:
      'Inspect the formatted draft layout before saving or exporting your prepared document.',
    icon: FileDown,
  },
];

/**
 * Four-card feature grid highlighting core LegalDocs TN capabilities.
 */
export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-y border-slate-200 bg-surface py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Built for Clarity and Structure
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Everything you need to prepare, review, and organize standard legal
            drafts in one place.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="flex flex-col transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary-blue/10 text-secondary-blue">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
