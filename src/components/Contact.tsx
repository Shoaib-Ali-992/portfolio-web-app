'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, Loader2, PhoneCallIcon, XCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, KaggleIcon } from '@/components/SocialIcons';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const subjectOptions = [
  'Job Opportunity / Freelance',
  'Data Science Consultation',
  'ML / AI Project',
  'Dashboard Development',
  'Speaking / Writing',
  'General Enquiry',
];

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'shoaibyy1234@gmail.com',
    href: 'mailto:shoaibyy1234@gmail.com',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'shoaib ali',
    href: 'https://www.linkedin.com/in/shoaib-ali-9a67b2263/',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Islamabad, Pakistan',
    href: null,
  },
  {
    icon: PhoneCallIcon,
    label: 'Phone',
    value: '+92 325 9163893',
   // href: 'mailto:shoaibyy1234@gmail.com',
  },
];

const socials = [
  { icon: GithubIcon,   label: 'GitHub',   href: 'https://github.com/Shoaib-Ali-992' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shoaib-ali-9a67b2263/' },
  { icon: TwitterIcon,  label: 'Twitter',  href: '#' },
  { icon: KaggleIcon,   label: 'Kaggle',   href: '#' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  }

  return (
    <section id="contact" className="py-24 bg-[#F5F5F5] relative overflow-hidden" aria-label="Contact">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#DFF1F1]/60 blur-3xl"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        aria-hidden="true"
      />

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Let&apos;s work together</h2>
          <p className="mt-3 text-slate-600 text-base max-w-xl mx-auto">
            Have a data challenge? Building a team? Let&apos;s talk. I typically respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <p className="text-slate-700 text-base leading-relaxed">
              Whether you&apos;re looking to hire a data professional, need a consultant for a
              specific project, or just want to talk data. I&apos;d love to hear from you.
            </p>

            <div className="flex flex-col gap-3">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-4 bg-[#DFF1F1] border border-[#BBD5DA] rounded-xl"
                >
                  <div className="p-2.5 bg-blue-100 rounded-lg flex-shrink-0">
                    <Icon className="w-5 h-5 text-blue-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-medium">{label}</p>
                    {href ? (
                      <a href={href} className="text-slate-900 text-sm hover:text-blue-600 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-900 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p className="text-slate-600 text-xs uppercase tracking-widest mb-3 font-semibold">Find me online</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="p-2.5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-lg text-slate-500 hover:text-slate-900 hover:border-[#BBD5DA] hover:bg-[#BBD5DA]/40 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 p-6 bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl"
              aria-label="Contact form"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-slate-700 text-sm font-medium mb-1.5">Name</label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange}
                    placeholder="John Smith"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#BBD5DA] rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-slate-700 text-sm font-medium mb-1.5">Email</label>
                  <input
                    id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#BBD5DA] rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-slate-700 text-sm font-medium mb-1.5">Subject</label>
                <select
                  id="subject" name="subject" required
                  value={form.subject} onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#BBD5DA] rounded-lg text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-colors appearance-none"
                >
                  <option value="" disabled className="text-slate-400">Select a subject…</option>
                  {subjectOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-slate-700 text-sm font-medium mb-1.5">Message</label>
                <textarea
                  id="message" name="message" required rows={5}
                  value={form.message} onChange={handleChange}
                  placeholder="Tell me about your project or opportunity…"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#BBD5DA] rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
                whileTap={{ scale: status === 'idle' ? 0.97 : 1 }}
                className={`flex items-center justify-center gap-2.5 py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                  status === 'success'
                    ? 'bg-green-500 text-white'
                    : status === 'error'
                    ? 'bg-red-500 text-white'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-200'
                } disabled:opacity-70 disabled:cursor-not-allowed`}
                aria-live="polite"
              >
                {status === 'loading' && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {status === 'success' && <CheckCircle2 className="w-4 h-4" aria-hidden="true" />}
                {status === 'error'   && <XCircle className="w-4 h-4" aria-hidden="true" />}
                {status === 'idle'    && <Send className="w-4 h-4" aria-hidden="true" />}
                {status === 'idle'    && 'Send Message'}
                {status === 'loading' && 'Sending…'}
                {status === 'success' && 'Message Sent!'}
                {status === 'error'   && 'Failed — Try Again'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
