'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { blogPosts } from '@/lib/data';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

export default function Blog() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="blog" className="py-24 bg-[#DFF1F1]/30" aria-label="Blog">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Insights</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">From the blog</h2>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            Sharing lessons learned, practical tutorials, and takes on the data science industry.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {blogPosts.map((post) => (
            <BlogCard key={post.title} post={post} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-500 font-medium transition-colors"
          >
            View all posts
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function BlogCard({ post }: { post: (typeof blogPosts)[0] }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      className="card-glow group flex flex-col bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl overflow-hidden transition-shadow"
    >
      <div className={"h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500"} aria-hidden="true" />

      <div className="flex flex-col flex-1 p-6 gap-4">
        <span className="self-start px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-500 text-white/90">
          {post.category}
        </span>

        <h3 className="text-slate-900 font-semibold text-base leading-snug group-hover:text-blue-600 transition-colors flex-1">
          {post.title}
        </h3>

        <p className="text-slate-700 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>

        <div className="flex items-center gap-4 text-slate-500 text-xs pt-1 border-t border-[#BBD5DA]">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <Link
          href={post.href}
          className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-500 text-sm font-medium transition-colors group/link"
          aria-label={`Read more: ${post.title}`}
        >
          Read More
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
