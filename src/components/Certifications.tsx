'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, GraduationCap, MapPin, Calendar, BadgeCheck } from 'lucide-react';
import { certifications, education } from '@/lib/data';

const fadeUp = {
  hidden:   { opacity: 0, y: 30 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const primaryColor = { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', bar: 'bg-gradient-to-r from-blue-500 to-cyan-500' };

const issuerEmoji: Record<string, string> = {
  Google: '🔵', IBM: '🟦', Microsoft: '🪟',
  Amazon: '🟠', 'DeepLearning.AI': '🧠', Tableau: '📊',
};

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="certifications"
      className="py-24 bg-[#F5F5F5] relative overflow-hidden"
      aria-label="Certifications and Education"
    >
      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Background</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Education &amp; Certifications</h2>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            Academic foundations and industry-recognised credentials across data science, BI, and cloud.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">

          {/* ── LEFT: Education timeline ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <GraduationCap className="w-5 h-5 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Education</h3>
            </div>

            <div className="flex flex-col gap-6">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.institution}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.2 + i * 0.15 }}
                    className="flex gap-4"
                  >
                    {/* Left: dot + line */}
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-9 h-9 rounded-full bg-white border-2 border-blue-400 flex items-center justify-center shadow-sm z-10">
                        <GraduationCap className="w-4 h-4 text-blue-500" aria-hidden="true" />
                      </div>
                      {i < education.length - 1 && (
                        <div className="w-0.5 flex-1 mt-1 bg-gradient-to-b from-blue-400 to-cyan-300" aria-hidden="true" />
                      )}
                    </div>

                    {/* Card — sits flush next to the dot */}
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="flex-1 mb-2 bg-white border border-[#BBD5DA] rounded-2xl overflow-hidden shadow-sm card-glow"
                    >
                      {/* Top bar flush with card top */}
                      <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-cyan-400" aria-hidden="true" />
                      <div className="p-5">

                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <h4 className="text-slate-900 font-bold text-base leading-tight">{edu.degree}</h4>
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

                      {/* Courses */}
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
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Award className="w-5 h-5 text-purple-600" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Certifications</h3>
            </div>

            <motion.div variants={container} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.name}
                  variants={fadeUp}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative bg-white border border-[#BBD5DA] rounded-2xl overflow-hidden shadow-sm card-glow cursor-default"
                >
                  {/* Primary color top bar */}
                  <div className={`h-1.5 w-full ${primaryColor.bar}`} aria-hidden="true" />

                  <div className="p-4">
                    {/* Issuer emoji + verified badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl" role="img" aria-label={cert.issuer}>
                        {issuerEmoji[cert.issuer] ?? '🏅'}
                      </span>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 border border-green-200 rounded-full">
                        <BadgeCheck className="w-3.5 h-3.5 text-green-500" aria-hidden="true" />
                        <span className="text-green-600 text-xs font-medium">Verified</span>
                      </div>
                    </div>

                    {/* Cert name */}
                    <h4 className="text-sm font-semibold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                      {cert.name}
                    </h4>

                    {/* Issuer + year */}
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 text-xs">{cert.issuer}</span>
                      <span className={`px-2.5 py-0.5 ${primaryColor.bg} ${primaryColor.text} text-xs font-bold rounded-full border ${primaryColor.border}`}>
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
