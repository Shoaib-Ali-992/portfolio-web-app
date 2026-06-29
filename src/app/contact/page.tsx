import type { Metadata } from 'next';
import Contact from '@/components/Contact';

export const metadata: Metadata = { title: 'Contact | Shoaib Ali' };

export default function ContactPage() {
  return <Contact />;
}
