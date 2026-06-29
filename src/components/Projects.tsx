'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/SocialIcons';
import { projects } from '@/lib/data';

const categories = ['All', 'Machine Learning', 'Data Analysis', 'Dashboard', 'NLP'];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveFilter((current) => {
        const idx = categories.indexOf(current);
        return categories[(idx + 1) % categories.length];
      });
    }, 3000);
    return () => clearInterval(id);
  }, [paused]);

  function handleFilterClick(cat: string) {
    setPaused(true);
    setActiveFilter(cat);
  }

  const filtered =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-[#DFF1F1]/30" aria-label="Projects">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
            Featured Work
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Projects</h2>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            Real-world data problems solved end-to-end, from business question to production deployment.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center items-center gap-2 mb-10"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterClick(cat)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-[#DFF1F1] border border-[#BBD5DA] text-slate-600 hover:text-slate-900 hover:bg-[#BBD5DA]/40'
              }`}
              aria-pressed={activeFilter === cat}
            >
              {!paused && activeFilter === cat && (
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-blue-400/50"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  aria-hidden="true"
                />
              )}
              {cat}
            </button>
          ))}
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
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}


function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.015 }}
      className="card-glow group flex flex-col bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl overflow-hidden transition-shadow"
    >
      <div className="h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500" aria-hidden="true" />

      <div className="flex flex-col flex-1 p-5 gap-4">
        <span className="self-start px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-500 text-white/90">
          {project.category}
        </span>

        <div className="flex-1">
          <h3 className="text-slate-900 font-semibold text-base leading-snug mb-2 group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-700 text-sm leading-relaxed line-clamp-3">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-[#BBD5DA]/40 border border-[#BBD5DA] rounded text-slate-700 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2 pt-1">
          <a
            href={project.github}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#BBD5DA]/30 hover:bg-[#BBD5DA]/60 border border-[#BBD5DA] rounded-lg text-slate-700 hover:text-slate-900 text-sm font-medium transition-colors"
            aria-label={`View ${project.title} on GitHub`}
          >
            <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={project.demo}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-white text-sm font-medium opacity-90 hover:opacity-100 transition-opacity"
            aria-label={`View live demo of ${project.title}`}
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
