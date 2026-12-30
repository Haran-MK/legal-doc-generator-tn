import { FileCheck2, FileText, FolderOpen, ShieldCheck } from 'lucide-react';

/**
 * Clearly labelled demonstration data for Phase 4 Dashboard UI.
 * Will be replaced by backend API responses in a later phase.
 */
export const SAMPLE_STATS = [
  {
    id: 'total',
    label: 'Total Documents',
    value: '12',
    helper: 'Sample count',
    icon: FolderOpen,
    tone: 'navy',
  },
  {
    id: 'rental',
    label: 'Rental Agreements',
    value: '7',
    helper: 'Sample count',
    icon: FileText,
    tone: 'blue',
  },
  {
    id: 'nda',
    label: 'NDAs',
    value: '5',
    helper: 'Sample count',
    icon: ShieldCheck,
    tone: 'success',
  },
  {
    id: 'drafts',
    label: 'Draft Documents',
    value: '4',
    helper: 'Sample count',
    icon: FileCheck2,
    tone: 'warning',
  },
];

export const SAMPLE_DOCUMENTS = [
  {
    id: 'demo-1',
    name: 'Chennai Residential Rental Draft',
    type: 'Rental Agreement',
    lastUpdated: '2026-12-28',
    status: 'Ready for Review',
    editRoute: '/rental-form',
  },
  {
    id: 'demo-2',
    name: 'Coimbatore Vendor NDA Draft',
    type: 'NDA',
    lastUpdated: '2026-12-27',
    status: 'Completed',
    editRoute: '/nda-form',
  },
  {
    id: 'demo-3',
    name: 'Madurai Commercial Lease Draft',
    type: 'Rental Agreement',
    lastUpdated: '2026-12-25',
    status: 'Draft',
    editRoute: '/rental-form',
  },
  {
    id: 'demo-4',
    name: 'Software Internship Mutual NDA',
    type: 'NDA',
    lastUpdated: '2026-12-22',
    status: 'Ready for Review',
    editRoute: '/nda-form',
  },
  {
    id: 'demo-5',
    name: 'Trichy Apartment Tenancy Draft',
    type: 'Rental Agreement',
    lastUpdated: '2026-12-19',
    status: 'Completed',
    editRoute: '/rental-form',
  },
];

export const SAMPLE_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Updated Chennai Residential Rental Draft',
    detail: 'Marked as Ready for Review (Sample)',
    time: '2 hours ago',
  },
  {
    id: 'act-2',
    title: 'Previewed Coimbatore Vendor NDA Draft',
    detail: 'Checked confidentiality duration clause (Sample)',
    time: 'Yesterday',
  },
  {
    id: 'act-3',
    title: 'Created Madurai Commercial Lease Draft',
    detail: 'Saved as Draft (Sample)',
    time: '3 days ago',
  },
];
