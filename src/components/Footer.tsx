import Link from 'next/link';
import { BarChart2, Mail, Download, ArrowRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, KaggleIcon, WhatsAppIcon } from '@/components/SocialIcons';
import { navLinks } from '@/lib/data';

const socials = [
  { icon: GithubIcon,   label: 'GitHub',   href: 'https://github.com/Shoaib-Ali-992',                 cls: 'fsi-github' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shoaib-ali-9a67b2263/', cls: 'fsi-linkedin' },
  { icon: TwitterIcon,  label: 'Twitter',  href: '#',                                                   cls: 'fsi-twitter' },
  { icon: KaggleIcon,   label: 'Kaggle',   href: '#',                                                   cls: 'fsi-kaggle' },
  { icon: WhatsAppIcon, label: 'WhatsApp', href: 'https://wa.me/923259163893',                         cls: 'fsi-whatsapp' },
  { icon: Mail,         label: 'Email',    href: 'mailto:shoaibmehmoodclaude@gmail.com',               cls: 'fsi-email' },
];

const techStack = ['Python', 'SQL', 'Power BI', 'TensorFlow', 'Tableau', 'Docker'];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer aria-label="Site footer" className="bg-[#DFF1F1] border-t border-[#BBD5DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* ── Main two-column grid ─────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT — Brand + CTA */}
          <div className="flex flex-col gap-5">

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
              <span className="text-green-600 text-sm font-semibold">Available for opportunities</span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 shadow-md shadow-blue-200">
                <BarChart2 className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <span className="font-bold text-slate-900 text-lg">
                Shoaib <span className="text-blue-600">Ali</span>
              </span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Let&apos;s build something{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  with data
                </span>
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                Data Scientist &amp; Analyst turning raw data into strategic insights.
                Open to full-time roles, freelance projects, and collaborations.
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-slate-500 text-xs">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              Lahore, Pakistan
            </div>

            <div className="flex flex-wrap gap-2">
              {techStack.map(t => (
                <span key={t} className="px-2.5 py-1 bg-white border border-[#BBD5DA] rounded-full text-slate-600 text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:shoaibmehmoodclaude@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-full transition-colors shadow-md shadow-blue-200 text-sm"
              >
                Hire Me
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#BBD5DA] hover:border-blue-400 hover:bg-white text-slate-700 font-medium rounded-full transition-colors text-sm"
                aria-label="Download resume"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>

          {/* RIGHT — Connect With Me + Social Orbs */}
          <div className="flex flex-col items-center gap-6">
            <div className="text-center">
              <h3 className="text-3xl sm:text-4xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 bg-clip-text text-transparent">
                  Connect
                </span>{' '}
                <span className="text-slate-900">With Me</span>
              </h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">
                Follow along and stay updated with my latest projects and insights.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {socials.map(({ icon: Icon, label, href, cls }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`footer-social-icon ${cls}`}
                >
                  <div className="fsi-orb">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <span className="fsi-label">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom strip — nav + copyright ──────────── */}
        <div className="border-t border-[#BBD5DA] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2" role="list">
              {navLinks.map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-slate-500 hover:text-blue-600 text-xs font-medium transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs text-slate-500 shrink-0">
            © {year} Shoaib Ali. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
