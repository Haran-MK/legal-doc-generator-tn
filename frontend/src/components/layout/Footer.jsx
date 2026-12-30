import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

const DOCUMENT_LINKS = [
  { label: 'Rental Agreement', to: '/rental-form' },
  { label: 'Non-Disclosure Agreement', to: '/nda-form' },
  { label: 'Document Review', to: '/review' },
  { label: 'AI Assistance', to: '/ai-help' },
  { label: 'My Documents', to: '/my-documents' },
];

/**
 * Platform footer with brand info, navigation links, document links, and disclaimer.
 */
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-primary-navy"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-navy text-white">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-base font-bold tracking-tight">
                LegalDocs TN
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
              AI-Powered Legal Document Generator for Tamil Nadu. Prepare
              structured Rental Agreements and Non-Disclosure Agreements with
              guided forms and clear clause explanations.
            </p>
            <p className="mt-4 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs font-medium text-text-primary">
              Student project. Not legal advice. Have a lawyer check this before
              use.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Navigation
            </h2>
            <ul className="mt-3 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-text-secondary transition-colors hover:text-primary-navy focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Documents & Tools
            </h2>
            <ul className="mt-3 space-y-2.5">
              {DOCUMENT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-text-secondary transition-colors hover:text-primary-navy focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-text-secondary sm:flex-row">
          <p>&copy; 2026 LegalDocs TN. All rights reserved.</p>
          <p>Built for Tamil Nadu legal document preparation workflows.</p>
        </div>
      </div>
    </footer>
  );
}
