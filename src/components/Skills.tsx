'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from '@/lib/data';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

function SkillBar({
  name, level, emoji, index, animateKey,
}: {
  name: string; level: number; emoji: string; index: number; animateKey: number;
}) {
  return (
    <motion.div variants={itemVariants} className="group">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base flex-shrink-0" role="img" aria-hidden="true">{emoji}</span>
          <span className="text-slate-800 text-sm font-medium group-hover:text-slate-900 transition-colors truncate">
            {name}
          </span>
        </div>
        <span className="text-slate-600 text-xs font-mono font-semibold flex-shrink-0 ml-2">{level}%</span>
      </div>
      <div className="h-1.5 bg-[#BBD5DA]/50 rounded-full overflow-hidden">
        <motion.div
          key={`${name}-${animateKey}`}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 1, delay: index * 0.08, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const [animateKey, setAnimateKey] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  useEffect(() => {
    const id = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % skillCategories.length);
      setAnimateKey((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  function handleTabClick(i: number) {
    setActiveTab(i);
    setAnimateKey((prev) => prev + 1);
  }

  return (
    <section id="skills" className="py-24 bg-[#F5F5F5] relative overflow-hidden" aria-label="Skills">
      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Technical Skills</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">My toolbox</h2>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            From data wrangling to model deployment. The full stack of tools I use to deliver insights.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Skill categories"
        >
          {skillCategories.map(({ category }, i) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeTab === i}
              aria-controls={`tab-panel-${i}`}
              onClick={() => handleTabClick(i)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === i
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-[#DFF1F1] border border-[#BBD5DA] text-slate-600 hover:text-slate-900 hover:bg-[#BBD5DA]/40'
              }`}
            >
              {activeTab === i && (
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-blue-400/50"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  aria-hidden="true"
                />
              )}
              {category}
            </button>
          ))}
        </motion.div>

        <div className="relative">
          {skillCategories.map(({ category, skills }, i) => (
            <div key={category} id={`tab-panel-${i}`} role="tabpanel" hidden={activeTab !== i}>
              {activeTab === i && (
                <motion.div
                  key={animateKey}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {skills.map((skill, j) => (
                    <div key={skill.name} className="p-5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl card-glow transition-shadow">
                      <SkillBar {...skill} index={j} animateKey={animateKey} />
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col gap-3 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className="flex gap-3 w-max" style={{ animation: 'marquee 35s linear infinite' }}>
            {[...skillCategories.flatMap(c => c.skills), ...skillCategories.flatMap(c => c.skills)].map(({ name, emoji }, i) => (
              <span key={`r1-${name}-${i}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-full text-slate-700 text-xs whitespace-nowrap">
                <span aria-hidden="true">{emoji}</span>{name}
              </span>
            ))}
          </div>
          <div className="flex gap-3 w-max" style={{ animation: 'marquee 35s linear infinite reverse' }}>
            {[...skillCategories.flatMap(c => c.skills).reverse(), ...skillCategories.flatMap(c => c.skills).reverse()].map(({ name, emoji }, i) => (
              <span key={`r2-${name}-${i}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-full text-slate-700 text-xs whitespace-nowrap">
                <span aria-hidden="true">{emoji}</span>{name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
