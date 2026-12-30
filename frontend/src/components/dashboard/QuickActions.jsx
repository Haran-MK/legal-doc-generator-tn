import { Link } from 'react-router-dom';
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const ACTIONS = [
  {
    title: 'Create Rental Agreement',
    description:
      'Prepare a Tamil Nadu residential or commercial rental agreement with guided party, property, and deposit fields.',
    to: '/rental-form',
    cta: 'Open Rental Form',
    icon: FileText,
    variant: 'primary',
  },
  {
    title: 'Create Non-Disclosure Agreement',
    description:
      'Draft a structured NDA covering confidential scope, exclusions, obligations, and termination terms.',
    to: '/nda-form',
    cta: 'Open NDA Form',
    icon: ShieldCheck,
    variant: 'secondary',
  },
];

/**
 * Quick action cards for starting Rental Agreement or NDA workflows.
 */
export default function QuickActions() {
  return (
    <section id="quick-actions" aria-label="Quick Actions">
      <h2 className="text-base font-semibold text-text-primary">
        Quick Actions
      </h2>
      <div className="mt-3 grid gap-5 md:grid-cols-2">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Card
              key={action.title}
              className="flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-navy/10 text-primary-navy">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-text-primary">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {action.description}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <Link to={action.to}>
                  <Button variant={action.variant} size="md">
                    <span>{action.cta}</span>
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
