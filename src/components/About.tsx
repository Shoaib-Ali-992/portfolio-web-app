'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Briefcase, Download, Mail } from 'lucide-react';

const roles = ['Data Scientist', 'ML Engineer', 'Data Analyst', 'BI Developer'];

const stats = [
  { value: 50, suffix: '+', label: 'Projects' },
  { value: 3,  suffix: '+', label: 'Years Exp.' },
  { value: 15, suffix: '+', label: 'Tools' },
];



function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  useEffect(() => {
    if (!isInView) return;
    const c = animate(0, value, { duration: 2, ease: 'easeOut', onUpdate: v => setCount(Math.floor(v)) });
    return () => c.stop();
  }, [isInView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx(i => (i + 1) % roles.length), 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="about" className="py-24 bg-[#F5F5F5]" aria-label="About">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">About Me</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">The person behind the data</h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch">

          {/* ── LEFT: Photo ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-4 w-full lg:w-[320px] xl:w-[360px] flex-shrink-0"
          >
            <div className="relative w-full flex-1 rounded-3xl overflow-hidden shadow-2xl border border-[#BBD5DA]" style={{ minHeight: '400px' }}>
              <Image
                src="/photo.png"
                alt="Shoaib Ali"
                fill
                className="object-cover"
                style={{ objectPosition: '50% 15%' }}
                priority
                quality={90}
                sizes="(max-width:1024px) 100vw, 50vw"
              />
              {/* Top accent bar */}
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400" aria-hidden="true" />
            </div>

            {/* Buttons under photo */}
            <div className="flex gap-3">
              <a
                href="mailto:shoaibmehmoodclaude@gmail.com"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-full transition-colors shadow-md shadow-blue-200"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Hire Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 border border-[#BBD5DA] hover:border-blue-400 hover:bg-[#DFF1F1] text-slate-700 text-sm font-semibold rounded-full transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT: Description ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 flex flex-col justify-between gap-6 py-2"
          >
            {/* Name + title */}
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Who I Am</p>
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                Shoaib{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Ali</span>
              </h3>
              <p className="mt-1.5 text-slate-600 font-medium text-base">Data Scientist &amp; Analyst</p>

              <div className="flex flex-wrap items-center gap-4 mt-3 text-slate-500 text-sm">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Lahore, Pakistan
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  Open to opportunities
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="w-14 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" aria-hidden="true" />

            {/* Bio */}
            <div className="flex flex-col gap-4">
              <p className="text-slate-600 text-base leading-relaxed">
                I am a passionate Data Scientist and Analyst with 3+ years of experience transforming complex datasets into clear, actionable strategies. I cover the full analytics lifecycle — from raw data wrangling and feature engineering to building production-grade machine learning models.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                My expertise spans predictive modelling, business intelligence, and data storytelling. I have built real-time Power BI dashboards for executive teams, uncovered churn patterns in million-row datasets, and delivered NLP models achieving 94% F1-score.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                I bridge the gap between data teams and business stakeholders, turning numbers into narratives that drive real decisions. I am open to full-time roles, freelance projects, and collaborations.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map(({ value, suffix, label }) => (
                <div key={label} className="bg-white border border-[#BBD5DA] rounded-2xl p-4 text-center shadow-sm hover:shadow-md hover:border-blue-200 transition-all">
                  <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    <Counter value={value} suffix={suffix} />
                  </p>
                  <p className="text-slate-500 text-xs mt-1 font-medium">{label}</p>
                </div>
              ))}
            </div>



          </motion.div>
        </div>
      </div>
    </section>
  );
}
