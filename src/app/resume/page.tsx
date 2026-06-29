import type { Metadata } from 'next';
import Resume from '@/components/Resume';

export const metadata: Metadata = { title: 'Resume | Shoaib Ali' };

export default function ResumePage() {
  return <Resume />;
}
