import type { Metadata } from 'next';
import SkillsPageContent from '@/components/SkillsPageContent';

export const metadata: Metadata = { title: 'Skills | Shoaib Ali' };

export default function SkillsPage() {
  return <SkillsPageContent />;
}
