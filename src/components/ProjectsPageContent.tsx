'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/SocialIcons';
import { projects } from '@/lib/data';

const CATEGORY_META: Record<string, { gradient: string; icon: string; badge: string }> = {
  'Machine Learning': {
    gradient: 'from-blue-500 to-indigo-600',
    icon: '🤖',
    badge: 'bg-blue-50 text-blue-700 border border-blue-200',
  },
  'Data Analysis': {
    gradient: 'from-orange-500 to-amber-500',
    icon: '📊',
    badge: 'bg-orange-50 text-orange-700 border border-orange-200',
  },
  'Dashboard': {
    gradient: 'from-purple-500 to-pink-500',
    icon: '📈',
    badge: 'bg-purple-50 text-purple-700 border border-purple-200',
  },
  'NLP': {
    gradient: 'from-green-500 to-teal-500',
    icon: '💬',
    badge: 'bg-green-50 text-green-700 border border-green-200',
  },
};

const DEFAULT_META = { gradient: 'from-blue-500 to-cyan-500', icon: '🔬', badge: 'bg-blue-50 text-blue-700 border border-blue-200' };

const allCategories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
const techCount = new Set(projects.flatMap(p => p.tags)).size;

const stats = [
  { value: projects.length.toString(),              label: 'Projects Built' },
  { value: (allCategories.length - 1).toString(),   label: 'Categories' },
  { value: `${techCount}+`,                         label: 'Technologies Used' },
  { value: '3+',                                    label: 'Years Experience' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function ProjectsPageContent() {
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  function countFor(cat: string) {
    return cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length;
  }

  return (
    <section id="projects" className="py-24 bg-[#F5F5F5] relative overflow-hidden" aria-label="Projects">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-purple-100/30 blur-3xl" />
      </div>

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Featured Work</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">My Projects</h1>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            Real-world data problems solved end-to-end, from business question to production deployment.
          </p>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-white border border-[#BBD5DA] rounded-2xl p-5 text-center shadow-sm">
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{value}</p>
              <p className="text-slate-500 text-xs mt-1 font-medium">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="group"
          aria-label="Filter projects by category"
        >
          {allCategories.map(cat => {
            const meta = CATEGORY_META[cat] ?? DEFAULT_META;
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                aria-pressed={isActive}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'bg-white border border-[#BBD5DA] text-slate-600 hover:text-slate-900 hover:border-blue-300'
                }`}
              >
                {cat !== 'All' && <span role="img" aria-hidden="true">{meta.icon}</span>}
                {cat}
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#DFF1F1] text-slate-500'
                }`}>
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, idx) => {
              const meta = CATEGORY_META[project.category] ?? DEFAULT_META;
              return (
                <motion.article
                  key={project.id}
                  variants={cardVariants}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className={`card-glow group flex flex-col bg-white border border-[#BBD5DA] rounded-2xl overflow-hidden transition-shadow ${
                    idx === 0 && filtered.length >= 3 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {/* Visual header */}
                  <div className={`relative h-28 bg-gradient-to-br ${meta.gradient} overflow-hidden`}>
                    {/* Decorative circles */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
                    <div className="absolute -bottom-8 -left-4 w-32 h-32 rounded-full bg-white/10" />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15" />
                    <div className="absolute bottom-3 left-3 w-5 h-5 rounded-full bg-white/15" />
                    {/* Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl drop-shadow-lg" role="img" aria-hidden="true">{meta.icon}</span>
                    </div>
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/20 text-white backdrop-blur-sm border border-white/30">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-5 gap-3">
                    <h3 className="text-slate-900 font-semibold text-base leading-snug group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed flex-1">{project.description}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[#DFF1F1] border border-[#BBD5DA] rounded text-slate-700 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-1">
                      <a
                        href={project.github}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-[#BBD5DA] hover:border-slate-400 bg-[#F5F5F5] hover:bg-[#DFF1F1] rounded-lg text-slate-700 text-sm font-medium transition-colors"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                      <a
                        href={project.demo}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 bg-gradient-to-r ${meta.gradient} rounded-lg text-white text-sm font-medium opacity-90 hover:opacity-100 transition-opacity`}
                        aria-label={`View live demo of ${project.title}`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
