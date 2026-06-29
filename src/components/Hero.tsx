'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronDown, ArrowRight, TrendingUp, Database, Brain } from 'lucide-react';

const roles = ['Data Scientist', 'Data Analyst', 'ML Engineer', 'BI Developer'];

const NET_NODES = [
  { x: 3,  y: 12 }, { x: 9,  y: 48 }, { x: 6,  y: 78 },
  { x: 18, y: 28 }, { x: 22, y: 65 }, { x: 28, y: 8  },
  { x: 32, y: 50 }, { x: 38, y: 20 }, { x: 36, y: 88 },
  { x: 50, y: 18 }, { x: 48, y: 55 }, { x: 55, y: 80 },
  { x: 65, y: 30 }, { x: 70, y: 60 }, { x: 62, y: 90 },
  { x: 78, y: 15 }, { x: 82, y: 45 }, { x: 75, y: 80 },
  { x: 90, y: 25 }, { x: 93, y: 48 }, { x: 97, y: 72 },
];

const NET_EDGES: [number, number][] = (() => {
  const edges: [number, number][] = [];
  const threshold = 26;
  for (let i = 0; i < NET_NODES.length; i++) {
    for (let j = i + 1; j < NET_NODES.length; j++) {
      const dx = NET_NODES[i].x - NET_NODES[j].x;
      const dy = NET_NODES[i].y - NET_NODES[j].y;
      if (Math.sqrt(dx * dx + dy * dy) < threshold) edges.push([i, j]);
    }
  }
  return edges;
})();

function NetworkBg() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {NET_EDGES.map(([i, j], k) => (
        <line key={k} x1={NET_NODES[i].x} y1={NET_NODES[i].y} x2={NET_NODES[j].x} y2={NET_NODES[j].y}
          stroke="#BBD5DA" strokeWidth="0.2" strokeOpacity="0.65" />
      ))}
      {NET_NODES.map((n, i) => (
        <motion.circle key={i} cx={n.x} cy={n.y} r="0.55" fill="#2563eb"
          fillOpacity={i % 3 === 0 ? 0.5 : 0.2}
          animate={
            i % 4 === 0 ? { r: [0.55, 1.3, 0.55], fillOpacity: [0.5, 0.85, 0.5] }
            : i % 5 === 0 ? { r: [0.4, 0.9, 0.4], fillOpacity: [0.2, 0.55, 0.2] }
            : {}
          }
          transition={{ duration: 2 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: (i * 0.3) % 2 }}
        />
      ))}
    </svg>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

function StatCard({ icon: Icon, label, value, color }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; value: string; color: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-[#DFF1F1] border border-[#BBD5DA] rounded-xl">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-4 h-4 text-white" aria-hidden="true" />
      </div>
      <div>
        <p className="text-slate-900 font-semibold text-sm">{value}</p>
        <p className="text-slate-600 text-xs font-medium">{label}</p>
      </div>
    </div>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex(p => (p + 1) % roles.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#F5F5F5]"
      aria-label="Hero section"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 grid-bg opacity-80" aria-hidden="true" />
      <NetworkBg />
      <motion.div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#BBD5DA]/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true" />
      <motion.div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#DFF1F1]/70 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }} aria-hidden="true" />
      <motion.div className="absolute top-1/3 left-1/2 w-72 h-72 rounded-full bg-blue-200/20 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }} aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Text content (visible on all screens) ── */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6">

            {/* Status badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-200 rounded-full text-blue-600 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" aria-hidden="true" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Heading + animated role */}
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Shoaib Ali
                </span>
              </h1>
              <div className="mt-3 flex items-center gap-2 h-12">
                <span className="text-2xl sm:text-3xl font-semibold text-slate-700">I&apos;m a</span>
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -24 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="block text-2xl sm:text-3xl font-bold text-blue-600"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-slate-700 text-lg leading-relaxed max-w-lg">
              I turn raw data into strategic insights by building predictive models, interactive
              dashboards, and scalable data pipelines that drive measurable business outcomes.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-full transition-colors shadow-md shadow-blue-200"
              >
                View My Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#BBD5DA] hover:border-blue-400 hover:bg-[#DFF1F1] text-slate-700 font-medium rounded-full transition-colors"
                aria-label="Download resume PDF"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            {/* Stat cards */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2">
              <StatCard icon={TrendingUp} label="Projects Completed"   value="50+" color="bg-blue-600"   />
              <StatCard icon={Database}   label="Years Experience"     value="3+"  color="bg-cyan-600"   />
              <StatCard icon={Brain}      label="Tools & Technologies" value="15+" color="bg-purple-600" />
              <StatCard icon={Brain}      label="Problem Solver"       value="✓"   color="bg-rose-500"   />
            </motion.div>
          </motion.div>

          {/* ── Right: DataViz (visible on all screens) ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <DataViz />
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}

function DataViz() {
  const bars = [65, 82, 48, 91, 73, 58, 85, 70, 95, 62];

  return (
    /* Extra padding gives room for the absolutely-positioned floating cards on all screen sizes */
    <div className="relative w-full max-w-md pt-10 pb-10 px-10 lg:pt-6 lg:pb-6 lg:px-8">

      {/* Main analytics card */}
      <div className="bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl p-6 shadow-xl shadow-[#BBD5DA]/30">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-slate-500 text-xs uppercase tracking-widest">Revenue Analytics</p>
            <p className="text-slate-900 font-semibold text-lg mt-0.5">Q1 - Q4 2024</p>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-100 border border-green-200 rounded-full">
            <TrendingUp className="w-3.5 h-3.5 text-green-600" />
            <span className="text-green-600 text-xs font-medium">+24.6%</span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex items-end gap-2 h-28 mb-4">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm"
              style={{ background: i === 8 ? 'linear-gradient(to top, #2563eb, #06b6d4)' : '#BBD5DA' }}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.06, ease: 'easeOut' }}
            />
          ))}
        </div>

        {/* Footer stats */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#BBD5DA]">
          {[
            { label: 'Total Revenue', value: '$2.4M' },
            { label: 'Avg. Accuracy', value: '91%'   },
            { label: 'Data Points',   value: '1.2M'  },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-slate-900 font-semibold text-sm">{value}</p>
              <p className="text-slate-600 text-xs font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating model performance card — top right */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 bg-[#DFF1F1] border border-[#BBD5DA] rounded-xl p-3.5 shadow-lg w-44"
      >
        <p className="text-slate-500 text-xs mb-2">Model Performance</p>
        {[
          { label: 'Accuracy', value: 91, color: 'bg-blue-500' },
          { label: 'F1 Score', value: 88, color: 'bg-cyan-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="mb-2 last:mb-0">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-500">{label}</span>
              <span className="text-slate-900 font-medium">{value}%</span>
            </div>
            <div className="h-1.5 bg-[#BBD5DA]/50 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${color}`}
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ duration: 1, delay: 1 }}
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Floating Python badge — bottom left */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-0 left-0 bg-[#DFF1F1] border border-[#BBD5DA] rounded-xl px-3.5 py-2.5 shadow-lg"
      >
        <div className="flex items-center gap-2">
          <span className="text-xl" role="img" aria-label="Python">🐍</span>
          <div>
            <p className="text-slate-900 text-xs font-semibold">Python</p>
            <p className="text-slate-500 text-xs">Primary Stack</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
