import Card from '../ui/Card';

const STEPS = [
  {
    step: '01',
    title: 'Choose your document.',
    description:
      'Pick either a Rental Agreement or a Non-Disclosure Agreement based on your needs.',
  },
  {
    step: '02',
    title: 'Enter the required details.',
    description:
      'Complete the guided form fields for parties, terms, durations, and key conditions.',
  },
  {
    step: '03',
    title: 'Review clauses and warnings.',
    description:
      'Check clause explanations and review any flagged items before finalizing.',
  },
  {
    step: '04',
    title: 'Preview and download your document.',
    description:
      'Inspect the full formatted preview and download or save it for professional review.',
  },
];

/**
 * Four-step workflow overview explaining how LegalDocs TN works.
 */
export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          How It Works
        </h2>
        <p className="mt-3 text-sm text-text-secondary sm:text-base">
          Go from initial details to a structured, review-ready draft in four
          simple steps.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item) => (
          <Card key={item.step} className="relative flex flex-col">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-navy text-sm font-bold text-white">
              {item.step}
            </span>
            <h3 className="mt-4 text-base font-semibold text-text-primary">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
