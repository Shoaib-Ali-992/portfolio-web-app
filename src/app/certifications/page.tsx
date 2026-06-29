import type { Metadata } from 'next';
import CertificationsPageContent from '@/components/CertificationsPageContent';

export const metadata: Metadata = { title: 'Certifications | Shoaib Ali' };

export default function CertificationsPage() {
  return <CertificationsPageContent />;
}
