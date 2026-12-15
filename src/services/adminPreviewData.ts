import { PreferredContactMethod, RequestType } from '@/src/translations';

export type SampleRequestStatus = 'new' | 'in_review' | 'contacted';

export interface SampleRequestRecord {
  id: string;
  reference: string;
  isSample: true;
  type: RequestType;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  categoryIdOrLabel: string;
  preferredContact: PreferredContactMethod;
  status: SampleRequestStatus;
  submittedDate: string;
  description: string;
}

export const SAMPLE_ADMIN_REQUESTS: SampleRequestRecord[] = [
  {
    id: 'sample-1',
    reference: 'REQ-001',
    isSample: true,
    type: 'service',
    fullName: 'Amina Hassan (Sample)',
    organization: 'Kati Logistics Ltd',
    email: 'sample.amina@example.org',
    phone: '+255 712 000 101',
    categoryIdOrLabel: 'Business Automation',
    preferredContact: 'whatsapp',
    status: 'new',
    submittedDate: '2026-12-10',
    description:
      'Sample preview record: Looking to digitize dispatch records and internal approval workflows.',
  },
  {
    id: 'sample-2',
    reference: 'REQ-002',
    isSample: true,
    type: 'service',
    fullName: 'Dr. Joseph Mwita (Sample)',
    organization: 'Central Field Research Initiative',
    email: 'sample.jmwita@example.org',
    phone: '+255 754 000 202',
    categoryIdOrLabel: 'Data & Research Solutions',
    preferredContact: 'email',
    status: 'in_review',
    submittedDate: '2026-12-09',
    description:
      'Sample preview record: Seeking structured digital data collection tooling for multi-ward surveys.',
  },
  {
    id: 'sample-3',
    reference: 'REQ-003',
    isSample: true,
    type: 'training',
    fullName: 'Neema Peter (Sample)',
    organization: 'Individual Learner',
    email: 'sample.neema@example.org',
    phone: '+255 688 000 303',
    categoryIdOrLabel: 'Website Development',
    preferredContact: 'whatsapp',
    status: 'contacted',
    submittedDate: '2026-12-08',
    description:
      'Sample preview record: Interested in practical website development training for beginners.',
  },
  {
    id: 'sample-4',
    reference: 'REQ-004',
    isSample: true,
    type: 'idea',
    fullName: 'Baraka Emmanuel (Sample)',
    organization: 'AgriLink Concept',
    email: 'sample.baraka@example.org',
    phone: '+255 782 000 404',
    categoryIdOrLabel: 'Web or Mobile Platform Idea',
    preferredContact: 'phone',
    status: 'new',
    submittedDate: '2026-12-07',
    description:
      'Sample preview record: Early-stage concept to coordinate smallholder produce storage reservations.',
  },
  {
    id: 'sample-5',
    reference: 'REQ-005',
    isSample: true,
    type: 'training',
    fullName: 'Grace Mushi (Sample)',
    organization: 'Dodoma Civic Hub',
    email: 'sample.grace@example.org',
    phone: '+255 765 000 505',
    categoryIdOrLabel: 'Artificial Intelligence Tools',
    preferredContact: 'email',
    status: 'in_review',
    submittedDate: '2026-12-06',
    description:
      'Sample preview record: Group orientation on using AI tools for administrative reporting.',
  },
  {
    id: 'sample-6',
    reference: 'REQ-006',
    isSample: true,
    type: 'service',
    fullName: 'Samuel Lyimo (Sample)',
    organization: 'Tanga Hardware Supply',
    email: 'sample.samuel@example.org',
    phone: '+255 655 000 606',
    categoryIdOrLabel: 'Software & Web Development',
    preferredContact: 'whatsapp',
    status: 'contacted',
    submittedDate: '2026-12-04',
    description:
      'Sample preview record: Corporate website and product catalog inquiry.',
  },
];
