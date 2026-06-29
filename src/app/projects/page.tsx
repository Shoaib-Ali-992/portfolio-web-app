import type { Metadata } from 'next';
import ProjectsPageContent from '@/components/ProjectsPageContent';

export const metadata: Metadata = { title: 'Projects | Shoaib Ali' };

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
