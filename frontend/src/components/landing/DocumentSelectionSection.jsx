import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileText, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const DOCUMENT_TYPES = [
  {
    title: 'Rental Agreement',
    subtitle: 'Residential & commercial tenancy preparation for Tamil Nadu.',
    icon: FileText,
    to: '/rental-form',
    cta: 'Start Rental Agreement',
    points: [
      'Landlord and tenant details.',
      'Property information.',
      'Rent and security deposit.',
      'Terms and conditions.',
    ],
  },
  {
    title: 'Non-Disclosure Agreement',
    subtitle: 'Protect confidential business, technical, and project information.',
    icon: ShieldCheck,
    to: '/nda-form',
    cta: 'Start NDA',
    points: [
      'Parties and purpose.',
      'Confidential information.',
      'Obligations and exclusions.',
      'Duration and termination.',
    ],
  },
];

/**
 * Document selection section linking users to the Rental Agreement and NDA workflows.
 */
export default function DocumentSelectionSection() {
  return (
    <section
      id="documents"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Choose a Document to Prepare
        </h2>
        <p className="mt-3 text-sm text-text-secondary sm:text-base">
          Select a structured template tailored to common Tamil Nadu legal
          document workflows.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {DOCUMENT_TYPES.map((doc) => {
          const Icon = doc.icon;
          return (
            <Card
              key={doc.title}
              className="flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy/10 text-primary-navy">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      {doc.title}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {doc.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                  {doc.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-text-primary"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <Link to={doc.to} className="block">
                  <Button variant="primary" className="w-full">
                    <span>{doc.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
