'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Download, ArrowRight, FileText } from 'lucide-react';

export default function Resume() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="resume"
      className="py-20 bg-gradient-to-r from-[#DFF1F1] via-[#BBD5DA]/30 to-[#DFF1F1] relative overflow-hidden"
      aria-label="Resume download"
    >
      <motion.div
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-blue-200/40 blur-3xl"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
        aria-hidden="true"
      />

      <div ref={sectionRef} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-100 border border-blue-200">
            <FileText className="w-8 h-8 text-blue-600" aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Want the full picture?
            </h2>
            <p className="mt-3 text-slate-700 text-base sm:text-lg max-w-2xl">
              Download my resume for a comprehensive view of my experience, education,
              and accomplishments, all on one page.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-full shadow-md shadow-blue-200 transition-colors"
              aria-label="Download resume as PDF"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              Download Resume
            </motion.a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-slate-700 hover:text-blue-600 font-medium transition-colors"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
