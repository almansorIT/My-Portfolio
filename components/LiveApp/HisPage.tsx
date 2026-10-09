'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import {
  faqs,
  GITHUB_URL,
  LINKEDIN_URL,
  modules,
  pillars,
  reportChecklist,
  SUPPORT_EMAIL,
  techStack,
  ui,
  type IconName,
  type Lang,
  type Text,
} from './hisContent'

// Geist has no Arabic glyphs — fall through to the same fonts the HIS app itself uses
const ARABIC_FONT_STACK =
  "var(--font-geist-sans), 'Segoe UI', 'Noto Naskh Arabic', 'Geeza Pro', Tahoma, sans-serif"

const iconPaths: Record<IconName, ReactNode> = {
  tasks: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <rect x="9" y="2.5" width="6" height="3" rx="1" />
      <path d="M9 12l2 2 4-4M9 17h6" />
    </>
  ),
  approvals: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  patients: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0111 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14.2a4.5 4.5 0 015 4.3" />
    </>
  ),
  medical: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  documents: (
    <>
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  inventory: (
    <>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v9a2 2 0 002 2h10a2 2 0 002-2V9M10 13h4" />
    </>
  ),
  purchasing: (
    <>
      <path d="M3 4h2l2.2 10.5a2 2 0 002 1.5h7.6a2 2 0 001.9-1.4L21 8H6" />
      <circle cx="10" cy="20" r="1.2" />
      <circle cx="17" cy="20" r="1.2" />
    </>
  ),
  billing: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  reports: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M8 16v-3M12 16V8M16 16v-5" />
    </>
  ),
  hr: (
    <>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M9.5 6V4.5h5V6" />
      <circle cx="9" cy="12" r="2" />
      <path d="M5.8 17a3.4 3.4 0 016.4 0M15 11h3M15 14.5h3" />
    </>
  ),
  settings: (
    <>
      <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6.6 18.2a6.5 6.5 0 0110.8 0" />
    </>
  ),
  language: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </>
  ),
  role: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 018.5-4.6M15 17l2 2 4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 0112 0c0 6 2.5 8 2.5 8h-17S6 15 6 9z" />
      <path d="M10 20.5a2.2 2.2 0 004 0" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  reconnect: (
    <>
      <path d="M20 11a8 8 0 00-14.3-4.5L4 8.5M4 4v4.5h4.5" />
      <path d="M4 13a8 8 0 0014.3 4.5l1.7-2M20 20v-4.5h-4.5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15h-.5A1.5 1.5 0 013 13.5v-9A1.5 1.5 0 014.5 3h9A1.5 1.5 0 0115 4.5V5" />
    </>
  ),
  check: <path d="M5 13l4 4L19 7" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="M6 9l6 6 6-6" />,
}

function Icon({ name, className = 'w-5 h-5' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

const GithubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const IconTile = ({ name }: { name: IconName }) => (
  <span className="shrink-0 w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center">
    <Icon name={name} />
  </span>
)

function SectionHeader({
  label,
  title,
  intro,
  isAr,
}: {
  label: string
  title: string
  intro?: string
  isAr: boolean
}) {
  return (
    <div className="mb-12">
      {/* Letter-spacing breaks Arabic letter joining, so the mono label style is Latin-only */}
      <span
        className={`text-cyan-400 text-sm ${isAr ? '' : 'font-mono tracking-widest uppercase'}`}
      >
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">{title}</h2>
      <div className="w-12 h-0.5 bg-cyan-400 mt-4" />
      {intro && <p className="text-slate-400 mt-4 max-w-2xl leading-relaxed">{intro}</p>}
    </div>
  )
}

function ContactCard({ title, lang }: { title: string; lang: Lang }) {
  const [copied, setCopied] = useState(false)
  const t = (text: Text) => text[lang]

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL)
      setCopied(true)
    } catch {
      // Clipboard can be blocked (permissions, insecure context) — the address is still visible to copy by hand
    }
  }

  // Pre-fill the email with the checklist so reports arrive with what I need to help
  const body = reportChecklist.map((item) => `${t(item)}: `).join('\r\n')
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(t(ui.mailSubject))}&body=${encodeURIComponent(`${body}\r\n\r\n`)}`

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center gap-3">
        <IconTile name="mail" />
        <h3 className="text-white font-semibold text-lg">{title}</h3>
      </div>

      {/* Email + copy */}
      <div className="mt-5 flex items-center gap-2 bg-[#080C14]/60 border border-slate-800 rounded-xl ps-4 pe-1.5 py-1.5">
        <span
          dir="ltr"
          className={`flex-1 min-w-0 truncate font-mono text-sm text-slate-200 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
        >
          {SUPPORT_EMAIL}
        </span>
        <button
          type="button"
          onClick={copyEmail}
          aria-label={t(ui.copyLabel)}
          className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors duration-200 ${
            copied
              ? 'border-cyan-400/40 text-cyan-400'
              : 'border-slate-700 text-slate-400 hover:border-cyan-400 hover:text-cyan-400'
          }`}
        >
          <Icon name={copied ? 'check' : 'copy'} className="w-3.5 h-3.5" />
          <span aria-live="polite">{copied ? t(ui.copied) : t(ui.copy)}</span>
        </button>
      </div>

      <a
        href={mailto}
        className="mt-3 w-full bg-cyan-400 text-[#080C14] font-semibold py-3 rounded-xl hover:bg-cyan-300 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
      >
        {t(ui.writeEmail)}
        <Icon name="arrow" className="w-4 h-4 rtl:rotate-180" />
      </a>

      {/* Other channels */}
      <div className="mt-6 pt-5 border-t border-slate-800">
        <p className={`text-slate-500 text-sm mb-3 ${lang === 'ar' ? '' : 'font-mono'}`}>
          {t(ui.alsoOn)}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors duration-200"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors duration-200"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

export default function HisPage({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const isAr = lang === 'ar'
  const otherLang: Lang = isAr ? 'en' : 'ar'
  const t = (text: Text) => text[lang]

  // Keep ?lang in the URL so a refreshed or shared link opens in the same language
  function switchLang() {
    setLang(otherLang)
    const url = new URL(window.location.href)
    if (otherLang === 'ar') url.searchParams.set('lang', 'ar')
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
  }

  return (
    <div
      lang={lang}
      dir={isAr ? 'rtl' : 'ltr'}
      style={isAr ? { fontFamily: ARABIC_FONT_STACK } : undefined}
      className="flex-1 flex flex-col bg-[#080C14]"
    >
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-[#080C14]/85 backdrop-blur-md border-b border-slate-800/80">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            dir="ltr"
            className="font-mono text-white font-bold text-lg tracking-tight select-none"
          >
            AM<span className="text-cyan-400">.</span>
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="hidden sm:inline text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors duration-200"
            >
              {t(ui.portfolio)}
            </Link>
            <button
              type="button"
              onClick={switchLang}
              aria-label={t(ui.switchLangLabel)}
              className="inline-flex items-center gap-2 border border-slate-700 text-slate-300 text-sm font-medium px-4 py-1.5 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-200"
            >
              <Icon name="language" className="w-4 h-4" />
              <span lang={otherLang}>{t(ui.switchLang)}</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* ── Hero + support card ── */}
        <section id="overview" className="relative overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-30" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 80% 70% at 50% 40%, transparent 30%, #080C14 100%)',
            }}
          />

          <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-12 items-start">
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-4">
                <Image
                  src="/assets/his-logo.svg"
                  alt="HIS logo"
                  width={64}
                  height={64}
                  preload
                  className="rounded-2xl"
                />
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 text-xs font-medium">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                  </span>
                  {t(ui.live)}
                </span>
              </div>

              <p className="mt-8 font-mono text-cyan-400 text-sm tracking-widest">HIS</p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-white leading-tight">
                {t(ui.title)}
              </h1>
              <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-2xl">
                {t(ui.intro)}
              </p>
              <p className="mt-4 text-slate-400">
                {t(ui.builtBy)}{' '}
                <Link
                  href="/"
                  className="text-white font-medium hover:text-cyan-400 transition-colors duration-200"
                >
                  Almansoor Mukhawi
                </Link>
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-cyan-400 text-[#080C14] text-sm font-semibold px-6 py-3 rounded-full hover:bg-cyan-300 transition-colors duration-200"
                >
                  {t(ui.ctaContact)}
                  <Icon name="arrow" className="w-4 h-4 rtl:rotate-180" />
                </a>
                <a
                  href="#modules"
                  className="inline-flex items-center gap-2 border border-slate-700 text-slate-300 text-sm font-medium px-6 py-3 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-200"
                >
                  {t(ui.ctaModules)}
                </a>
              </div>

              <div className="mt-10">
                <p className={`text-slate-500 text-sm mb-3 ${isAr ? '' : 'font-mono'}`}>
                  {t(ui.builtWith)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      dir="ltr"
                      className="px-2 py-0.5 text-xs font-mono text-slate-400 bg-slate-800/80 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
              <p className="text-slate-300 leading-relaxed mb-5">{t(ui.supportText)}</p>
              <ContactCard title={t(ui.supportTitle)} lang={lang} />
            </aside>
          </div>
        </section>

        {/* ── Screenshot ── */}
        <section id="look" className="py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeader
              label={t(ui.lookLabel)}
              title={t(ui.lookTitle)}
              intro={t(ui.lookIntro)}
              isAr={isAr}
            />
            <figure className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-2xl shadow-cyan-400/5">
              <div
                className="flex items-center gap-1.5 px-4 h-9 border-b border-slate-800 bg-slate-900"
                dir="ltr"
                aria-hidden="true"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              </div>
              {/* Pre-sized WebP served as-is: next.config.ts caps the optimizer at 640px, which would blur it */}
              <Image
                src="/assets/his-dashboard.webp"
                alt={t(ui.screenshotAlt)}
                width={1600}
                height={770}
                unoptimized
                className="w-full h-auto"
              />
            </figure>
          </div>
        </section>

        {/* ── Design pillars ── */}
        <section id="design" className="py-20 lg:py-24 relative scroll-mt-16">
          <div className="absolute inset-0 bg-slate-900/20 pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-6">
            <SectionHeader label={t(ui.designLabel)} title={t(ui.designTitle)} isAr={isAr} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.icon}
                  className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/40 transition-colors duration-300"
                >
                  <IconTile name={pillar.icon} />
                  <h3 className="mt-4 text-white font-semibold">{t(pillar.title)}</h3>
                  <p className="mt-2 text-slate-400 text-sm leading-relaxed">{t(pillar.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Modules ── */}
        <section id="modules" className="py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeader
              label={t(ui.modulesLabel)}
              title={t(ui.modulesTitle)}
              intro={t(ui.modulesIntro)}
              isAr={isAr}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {modules.map((mod) => (
                <div
                  key={mod.icon}
                  className="flex gap-4 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 hover:border-cyan-400/40 transition-colors duration-300"
                >
                  <IconTile name={mod.icon} />
                  <div className="min-w-0">
                    <h3 className="text-white font-semibold">{t(mod.name)}</h3>
                    <p lang={otherLang} className="text-xs text-slate-500 mt-0.5">
                      {mod.name[otherLang]}
                    </p>
                    <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                      {t(mod.description)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Quick fixes ── */}
        <section id="help" className="py-20 lg:py-24 relative scroll-mt-16">
          <div className="absolute inset-0 bg-slate-900/20 pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-6">
            <SectionHeader
              label={t(ui.helpLabel)}
              title={t(ui.helpTitle)}
              intro={t(ui.helpIntro)}
              isAr={isAr}
            />
            <div className="space-y-3 max-w-3xl">
              {faqs.map((faq) => (
                <details
                  key={faq.question.en}
                  className="group bg-slate-900/80 border border-slate-800 rounded-2xl open:border-cyan-400/30 transition-colors duration-200"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 text-white font-medium [&::-webkit-details-marker]:hidden">
                    {t(faq.question)}
                    <Icon
                      name="chevron"
                      className="w-4 h-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">
                    {t(faq.answer)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeader
              label={t(ui.contactLabel)}
              title={t(ui.contactTitle)}
              isAr={isAr}
            />
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-slate-300 text-lg leading-relaxed">{t(ui.contactIntro)}</p>
                <h3 className="mt-8 text-white font-semibold">{t(ui.checklistTitle)}</h3>
                <ul className="mt-4 space-y-3">
                  {reportChecklist.map((item) => (
                    <li key={item.en} className="flex items-start gap-3 text-slate-400">
                      <Icon name="check" className="w-5 h-5 shrink-0 text-cyan-400 mt-0.5" />
                      {t(item)}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-amber-300/90 bg-amber-400/5 border border-amber-400/20 rounded-xl px-4 py-3 leading-relaxed">
                  {t(ui.privacyNote)}
                </p>
              </div>
              <ContactCard title={t(ui.contactCardTitle)} lang={lang} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors duration-200"
          >
            <Icon name="arrow" className="w-4 h-4 rotate-180 rtl:rotate-0" />
            {t(ui.backToPortfolio)}
          </Link>
          <p className="text-slate-600 text-sm font-mono" dir="ltr">
            <span className="text-slate-400">Almansoor Mukhawi</span> · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  )
}
