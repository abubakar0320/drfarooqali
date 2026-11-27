import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact & Academic CV',
  description:
    'Contact Dr. Farooq Ali for university lectures, Islamic Studies research supervision, advisory, or print the verified academic CV summary.',
};

export default function ContactPage() {
  return <ContactClient />;
}
