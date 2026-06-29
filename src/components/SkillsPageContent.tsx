'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from '@/lib/data';

const LEVELS = [
  { label: 'Expert',     min: 90, color: 'from-blue-500 to-blue-600' },
  { label: 'Advanced',   min: 75, color: 'from-cyan-500 to-cyan-600' },
  { label: 'Proficient', min: 60, color: 'from-teal-500 to-teal-600' },
  { label: 'Learning',   min: 0,  color: 'from-slate-400 to-slate-500' },
];

const CATEGORY_META: Record<string, { icon: string; accent: string }> = {
  'Languages':          { icon: '💻', accent: 'from-blue-500 to-indigo-500' },
  'Libraries & ML':     { icon: '🤖', accent: 'from-purple-500 to-pink-500' },
  'BI & Visualization': { icon: '📊', accent: 'from-green-500 to-teal-500' },
  'Databases':          { icon: '🗄️', accent: 'from-orange-500 to-red-500' },
  'Cloud & MLOps':      { icon: '☁️', accent: 'from-cyan-500 to-sky-500' },
};

function getLevel(level: number) {
  return LEVELS.find(l => level >= l.min) ?? LEVELS[LEVELS.length - 1];
}

const totalSkills = skillCategories.reduce((sum, c) => sum + c.skills.length, 0);
const expertCount = skillCategories.flatMap(c => c.skills).filter(s => s.level >= 90).length;

const stats = [
  { value: skillCategories.length.toString(), label: 'Skill Categories' },
  { value: totalSkills.toString(),            label: 'Total Skills' },
  { value: expertCount.toString(),            label: 'Expert Level' },
  { value: '3+',                              label: 'Years Experience' },
];

export default function SkillsPageContent() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="py-24 bg-[#F5F5F5] relative overflow-hidden" aria-label="Skills">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-cyan-100/40 blur-3xl" />
      </div>

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Technical Proficiency</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">My Expertise</h1>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            From data wrangling to model deployment. The full stack of tools I use daily.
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

        {/* Level legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-5 mb-10"
        >
          {LEVELS.map(({ label, color }) => (
            <div key={label} className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${color} flex-shrink-0`} />
              <span className="text-slate-600 text-xs font-medium">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Category cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map(({ category, skills }, catIdx) => {
            const meta = CATEGORY_META[category] ?? { icon: '🔧', accent: 'from-blue-500 to-cyan-500' };
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + catIdx * 0.1 }}
                className="bg-white border border-[#BBD5DA] rounded-2xl overflow-hidden shadow-sm card-glow transition-shadow"
              >
                <div className={`h-1.5 bg-gradient-to-r ${meta.accent}`} />
                <div className="px-5 pt-4 pb-3 flex items-center gap-2.5 border-b border-[#BBD5DA]/60">
                  <span className="text-xl" role="img" aria-hidden="true">{meta.icon}</span>
                  <span className="font-semibold text-slate-800 text-sm">{category}</span>
                  <span className="ml-auto text-xs text-slate-400 font-medium">{skills.length} skills</span>
                </div>

                <div className="px-5 py-4 flex flex-col gap-4">
                  {skills.map((skill, j) => {
                    const lv = getLevel(skill.level);
                    return (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-sm flex-shrink-0" role="img" aria-hidden="true">{skill.emoji}</span>
                            <span className="text-slate-700 text-sm font-medium truncate">{skill.name}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold bg-gradient-to-r ${lv.color} text-white leading-none`}>
                              {lv.label}
                            </span>
                            <span className="text-slate-400 text-xs font-mono">{skill.level}%</span>
                          </div>
                        </div>
                        <div className="h-1.5 bg-[#BBD5DA]/50 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${lv.color}`}
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ duration: 1, delay: 0.3 + catIdx * 0.1 + j * 0.05, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dual marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 flex flex-col gap-3 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className="flex gap-3 w-max" style={{ animation: 'marquee 35s linear infinite' }}>
            {[...skillCategories.flatMap(c => c.skills), ...skillCategories.flatMap(c => c.skills)].map(({ name, emoji }, i) => (
              <span key={`r1-${name}-${i}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#BBD5DA] rounded-full text-slate-700 text-xs whitespace-nowrap">
                <span aria-hidden="true">{emoji}</span>{name}
              </span>
            ))}
          </div>
          <div className="flex gap-3 w-max" style={{ animation: 'marquee 35s linear infinite reverse' }}>
            {[...skillCategories.flatMap(c => c.skills).reverse(), ...skillCategories.flatMap(c => c.skills).reverse()].map(({ name, emoji }, i) => (
              <span key={`r2-${name}-${i}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#BBD5DA] rounded-full text-slate-700 text-xs whitespace-nowrap">
                <span aria-hidden="true">{emoji}</span>{name}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
