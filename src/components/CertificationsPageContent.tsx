'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, GraduationCap, MapPin, Calendar, BadgeCheck, ExternalLink } from 'lucide-react';
import { certifications, education } from '@/lib/data';

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const container = {
  hidden:   {},
  visible:  { transition: { staggerChildren: 0.09 } },
};

const ISSUER_META: Record<string, { bar: string; badge: string; text: string; emoji: string }> = {
  'Google':          { bar: 'from-blue-500 to-blue-600',       badge: 'bg-blue-50 border-blue-200',     text: 'text-blue-700',   emoji: '🔵' },
  'IBM':             { bar: 'from-slate-600 to-blue-700',      badge: 'bg-slate-50 border-slate-200',   text: 'text-slate-700',  emoji: '🟦' },
  'Microsoft':       { bar: 'from-yellow-400 to-green-500',    badge: 'bg-yellow-50 border-yellow-200', text: 'text-yellow-700', emoji: '🪟' },
  'Amazon':          { bar: 'from-orange-500 to-amber-500',    badge: 'bg-orange-50 border-orange-200', text: 'text-orange-700', emoji: '🟠' },
  'DeepLearning.AI': { bar: 'from-purple-500 to-violet-600',   badge: 'bg-purple-50 border-purple-200', text: 'text-purple-700', emoji: '🧠' },
  'Tableau':         { bar: 'from-teal-500 to-cyan-500',       badge: 'bg-teal-50 border-teal-200',     text: 'text-teal-700',   emoji: '📊' },
};

const DEFAULT_META = { bar: 'from-blue-500 to-cyan-500', badge: 'bg-blue-50 border-blue-200', text: 'text-blue-700', emoji: '🏅' };

const issuers = new Set(certifications.map(c => c.issuer)).size;

const stats = [
  { value: certifications.length.toString(), label: 'Certifications' },
  { value: education.length.toString(),      label: 'Degrees' },
  { value: issuers.toString(),               label: 'Issuers' },
  { value: '2022',                           label: 'Learning Since' },
];

export default function CertificationsPageContent() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="certifications"
      className="py-24 bg-[#F5F5F5] relative overflow-hidden"
      aria-label="Certifications and Education"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-purple-100/30 blur-3xl" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Background</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Education &amp; Certifications</h1>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            Academic foundations and industry-recognised credentials across data science, BI, and cloud.
          </p>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-white border border-[#BBD5DA] rounded-2xl p-5 text-center shadow-sm">
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{value}</p>
              <p className="text-slate-500 text-xs mt-1 font-medium">{label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">

          {/* ── LEFT: Education timeline ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <GraduationCap className="w-5 h-5 text-blue-600" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Education</h2>
            </div>

            <div className="flex flex-col gap-6">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.25 + i * 0.15 }}
                  className="flex gap-4"
                >
                  {/* Dot + line */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-9 h-9 rounded-full bg-white border-2 border-blue-400 flex items-center justify-center shadow-sm z-10">
                      <GraduationCap className="w-4 h-4 text-blue-500" aria-hidden="true" />
                    </div>
                    {i < education.length - 1 && (
                      <div className="w-0.5 flex-1 mt-1 bg-gradient-to-b from-blue-400 to-cyan-300" aria-hidden="true" />
                    )}
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="flex-1 mb-2 bg-white border border-[#BBD5DA] rounded-2xl overflow-hidden shadow-sm card-glow"
                  >
                    <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-cyan-400" aria-hidden="true" />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <h3 className="text-slate-900 font-bold text-base leading-tight">{edu.degree}</h3>
                          <p className="text-blue-600 font-semibold text-sm mt-0.5">{edu.field}</p>
                        </div>
                        <span className="flex-shrink-0 px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-600 text-xs font-semibold rounded-full">
                          {edu.grade}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 mt-3 text-slate-500 text-xs">
                        <span className="flex items-center gap-1">
                          <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                          {edu.institution}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {edu.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {edu.period}
                        </span>
                      </div>

                      <p className="mt-3 text-slate-600 text-sm leading-relaxed">{edu.description}</p>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {edu.courses.map(c => (
                          <span key={c} className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-slate-600 text-xs font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Certifications grid ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Award className="w-5 h-5 text-purple-600" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Certifications</h2>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {certifications.map((cert) => {
                const meta = ISSUER_META[cert.issuer] ?? DEFAULT_META;
                return (
                  <motion.div
                    key={cert.name}
                    variants={fadeUp}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group flex flex-col bg-white border border-[#BBD5DA] rounded-2xl overflow-hidden shadow-sm card-glow"
                  >
                    {/* Issuer-specific top bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${meta.bar}`} aria-hidden="true" />

                    <div className="flex flex-col flex-1 p-4 gap-3">
                      {/* Top row: emoji + verified */}
                      <div className="flex items-center justify-between">
                        <span className="text-2xl" role="img" aria-label={cert.issuer}>{meta.emoji}</span>
                        <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 border border-green-200 rounded-full">
                          <BadgeCheck className="w-3.5 h-3.5 text-green-500" aria-hidden="true" />
                          <span className="text-green-600 text-xs font-medium">Verified</span>
                        </div>
                      </div>

                      {/* Name */}
                      <h3 className="text-sm font-semibold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors flex-1">
                        {cert.name}
                      </h3>

                      {/* Issuer + year row */}
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 text-xs">{cert.issuer}</span>
                        <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${meta.badge} ${meta.text}`}>
                          {cert.year}
                        </span>
                      </div>

                      {/* View certificate button */}
                      <a
                        href={cert.certUrl ?? '#'}
                        target={cert.certUrl ? '_blank' : undefined}
                        rel={cert.certUrl ? 'noopener noreferrer' : undefined}
                        className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                          cert.certUrl
                            ? 'border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100'
                            : 'border-[#BBD5DA] bg-[#F5F5F5] text-slate-400 cursor-not-allowed'
                        }`}
                        aria-label={`View ${cert.name} certificate`}
                      >
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        {cert.certUrl ? 'View Certificate' : 'Coming Soon'}
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
