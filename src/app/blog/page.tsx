import type { Metadata } from 'next';
import BlogPageContent from '@/components/BlogPageContent';

export const metadata: Metadata = { title: 'Blog | Shoaib Ali' };

export default function BlogPage() {
  return <BlogPageContent />;
}
