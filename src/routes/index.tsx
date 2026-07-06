import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

/* ---------- Global CSS: smooth scroll + keyframes (single-file) ---------- */
const globalCss = `
  html { scroll-behavior: smooth; }
  @keyframes marquee { to { transform: translateX(-50%); } }
`

/* ---------- Scroll-reveal wrapper ---------- */
function FadeInUp({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* ---------- Brand logo ---------- */
function PletyLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 20V6a2 2 0 0 1 2-2h6a5 5 0 0 1 0 10H8" />
      <path d="M12 14l6 6" />
    </svg>
  )
}

/* ---------- Marquee brand logos (stroke SVG) ---------- */
function BrandMark({ name }: { name: string }) {
  const marks: Record<string, React.ReactNode> = {
    Springfield: <path d="M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0M8 12h8" />,
    Orbitc: (
      <>
        <circle cx="12" cy="12" r="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
      </>
    ),
    Cloud: (
      <path d="M6 16a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A3.5 3.5 0 1 1 17 16H6z" />
    ),
    Amster: <path d="M4 18L12 5l8 13M8 18h8" />,
    Nexus: <path d="M5 19V6l14 12V5" />,
  }
  return (
    <div className="flex flex-shrink-0 items-center gap-2.5 px-8 text-gray-500">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        {marks[name]}
      </svg>
      <span className="text-lg font-medium tracking-tight">{name}</span>
    </div>
  )
}

function Marquee() {
  const brands = ['Springfield', 'Orbitc', 'Cloud', 'Amster', 'Nexus']
  const group = (key: string) => (
    <div className="flex items-center" key={key}>
      {brands.map((b) => (
        <BrandMark name={b} key={`${key}-${b}`} />
      ))}
    </div>
  )
  return (
    <div
      className="w-full overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
      }}
    >
      <div className="flex w-max animate-[marquee_30s_linear_infinite]">
        {['a', 'b', 'c', 'd'].map((k) => group(k))}
      </div>
    </div>
  )
}

/* ---------- Shared bits ---------- */
function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-gray-200">
      {children}
    </button>
  )
}

function SecondaryButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-full border border-white/5 bg-[#1F1F22] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2A2D]">
      {children}
    </button>
  )
}

function Badge({
  children,
  color = 'text-gray-300',
}: {
  children: React.ReactNode
  color?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium backdrop-blur-sm ${color}`}
    >
      {children}
    </span>
  )
}

/* ---------- Navigation ---------- */
const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Features', id: 'features' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button
          onClick={() => go('about')}
          className="flex items-center gap-2 text-white"
        >
          <PletyLogo />
          <span className="text-lg font-semibold tracking-tight">Plety</span>
        </button>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <button className="rounded-full border border-white/5 bg-[#1F1F22] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2A2D]">
            Get started
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`overflow-hidden border-t border-white/5 bg-black/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="py-3 text-left text-base font-medium text-gray-300 transition-colors hover:text-white"
            >
              {l.label}
            </button>
          ))}
          <button className="mt-2 rounded-full border border-white/5 bg-[#1F1F22] px-5 py-2.5 text-sm font-medium text-white">
            Get started
          </button>
        </div>
      </div>
    </nav>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section
      id="about"
      className="relative z-0 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-32"
    >
      <video
        className="absolute inset-0 -z-10 min-h-full min-w-full object-cover opacity-90"
        src="https://cdn.sceneai.art/Hero%20Section%20Video/50b4f304-cdca-4e12-8735-580d225834be.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-black" />

      <FadeInUp className="flex flex-col items-center">
        <div className="mb-8">
          <Badge>✨ Announcing API 2.0</Badge>
        </div>

        <h1 className="mb-6 max-w-4xl text-center text-5xl font-medium tracking-tight md:text-7xl">
          The intelligence layer <br /> for clear{' '}
          <span className="font-serif font-normal italic">decisions.</span>
        </h1>

        <p className="max-w-2xl text-center text-[16px] text-gray-400">
          Our platform integrates seamlessly into your stack to deliver
          real-time understanding, not just predictions.
        </p>

        <div className="mt-8 flex flex-row items-center gap-3">
          <PrimaryButton>Get started</PrimaryButton>
          <SecondaryButton>Learn more</SecondaryButton>
        </div>
      </FadeInUp>

      <FadeInUp className="mt-24 w-full" delay={150}>
        <p className="mb-8 text-center text-sm font-medium text-gray-500">
          Trusted by industry leaders
        </p>
        <Marquee />
      </FadeInUp>
    </section>
  )
}

/* ---------- Feature 1: AI Chat ---------- */
function FeatureChat() {
  return (
    <section
      id="features"
      className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-2"
    >
      <FadeInUp>
        <Badge color="text-yellow-400">✨ AI chat</Badge>
        <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          Where speed meets intelligent conversation.
        </h2>
        <p className="mt-6 max-w-xl text-gray-400">
          A conversational AI assistant that understands your questions,
          provides intelligent answers, and helps you get things done fast from
          casual chats to complex tasks.
        </p>
        <div className="mt-8">
          <PrimaryButton>Get started</PrimaryButton>
        </div>
      </FadeInUp>

      <FadeInUp delay={150}>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-8">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://cdn.sceneai.art/Hero%20Section%20Video/1bcc8fa3-37f6-4c53-8591-0347e4c7f8ac.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-black/20" />

          <div className="relative rounded-2xl border border-white/10 bg-[#1C1C1E]/90 p-4 backdrop-blur-xl">
            <div className="flex flex-wrap gap-2">
              {['Create image', 'Summarize', 'Brainstorm', 'Code'].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
              <span className="flex-1 text-sm text-gray-500">
                Ask anything...
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="h-5 w-5 text-gray-400"
              >
                <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 18v3" />
              </svg>
              <div className="flex items-end gap-0.5">
                {[3, 6, 4, 7, 3].map((h, i) => (
                  <span
                    key={i}
                    className="w-0.5 rounded-full bg-gray-400"
                    style={{ height: `${h * 2}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>
    </section>
  )
}

/* ---------- Feature 2: AI Transcription ---------- */
function FeatureTranscription() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-2">
      <FadeInUp className="order-2 lg:order-1" delay={150}>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-8">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://cdn.sceneai.art/Hero%20Section%20Video/736fd4a0-70ac-4f44-9633-55769ead6aca.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-black/20" />

          <div className="relative rounded-2xl border border-white/10 bg-[#1C1C1E]/90 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white text-black">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <span className="text-sm font-medium text-white">
                11:06 AM – Chris
              </span>
            </div>
            <div className="mt-4 flex h-10 items-center gap-0.5">
              {Array.from({ length: 48 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-gray-500"
                  style={{ height: `${20 + Math.abs(Math.sin(i) * 60)}%` }}
                />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              "Let's align on the roadmap for Q3. The transcription engine now
              handles overlapping speakers, so we can ship the meeting notes
              feature ahead of schedule."
            </p>
          </div>
        </div>
      </FadeInUp>

      <FadeInUp className="order-1 lg:order-2">
        <Badge color="text-green-400">✨ AI transcription</Badge>
        <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          Turn speech into text with speed and precision.
        </h2>
        <p className="mt-6 max-w-xl text-gray-400">
          Automatically convert speech into accurate, editable text in real
          time. Perfect for meetings, interviews, voice notes, and more, powered
          by advanced speech recognition technology.
        </p>
        <div className="mt-8">
          <PrimaryButton>Get started</PrimaryButton>
        </div>
      </FadeInUp>
    </section>
  )
}

/* ---------- FAQ ---------- */
const FAQS = [
  {
    q: 'Is my data safe and private?',
    a: 'Yes. All data is encrypted in transit and at rest. We never train models on your private content, and you can delete your data at any time.',
  },
  {
    q: 'Do you offer a free trial?',
    a: 'Every plan starts with a 14-day free trial. No credit card required, and you can cancel anytime with a single click.',
  },
  {
    q: 'Which languages are supported?',
    a: 'Our transcription and chat engines support over 50 languages with automatic language detection built in.',
  },
  {
    q: 'Can I integrate with my existing stack?',
    a: 'Absolutely. We ship a REST API, webhooks, and SDKs for JavaScript and Python so you can plug Plety into any workflow.',
  },
  {
    q: 'How is billing handled?',
    a: 'Billing is monthly or annual, based on usage. You can upgrade, downgrade, or cancel your plan at any time from the dashboard.',
  },
]

function FaqItem({
  q,
  a,
  open,
  onToggle,
  border,
}: {
  q: string
  a: string
  open: boolean
  onToggle: () => void
  border: boolean
}) {
  return (
    <div className={border ? 'border-b border-white/10' : ''}>
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-6 py-6 text-left"
      >
        <span className="text-base font-medium text-white">{q}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <div
        className="grid px-6 transition-all duration-300 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-sm text-gray-400">{a}</p>
        </div>
      </div>
    </div>
  )
}

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-32">
      <FadeInUp>
        <h2 className="mb-12 text-center text-4xl font-semibold tracking-tight md:text-5xl">
          We've got answers
        </h2>
      </FadeInUp>
      <FadeInUp delay={100}>
        <div className="rounded-xl border border-white/10 bg-transparent">
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              border={i !== FAQS.length - 1}
            />
          ))}
        </div>
      </FadeInUp>
    </section>
  )
}

/* ---------- Footer ---------- */
function Footer() {
  const cols = [
    { title: 'Product', links: ['About', 'Pricing', 'Changelog', 'Contact'] },
    { title: 'Legal', links: ['Terms of service', 'Privacy policy', '404'] },
    {
      title: 'Connect',
      links: ['Instagram', 'YouTube', 'LinkedIn', 'Twitter / X'],
    },
  ]
  return (
    <footer
      id="contact"
      className="relative z-0 overflow-hidden border-t border-white/5 px-6 pb-10 pt-32"
    >
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        src="https://cdn.sceneai.art/Hero%20Section%20Video/50b4f304-cdca-4e12-8735-580d225834be.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black/60 to-black" />

      <FadeInUp className="mb-32 flex flex-col items-center text-center">
        <h2 className="text-4xl font-medium tracking-tight md:text-6xl">
          Ready to automate{' '}
          <span className="font-serif font-normal italic">everything?</span>
        </h2>
        <div className="mt-8 flex flex-row items-center gap-3">
          <PrimaryButton>Get started</PrimaryButton>
          <SecondaryButton>Learn more</SecondaryButton>
        </div>
      </FadeInUp>

      <div className="mx-auto mb-24 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <PletyLogo />
            <span className="text-xl font-bold">Plety</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-gray-400">
            Speed, scale, and smarts — deployed.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold text-white">{c.title}</h3>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center gap-4 border-t border-white/5 pt-8 text-xs text-gray-500 md:flex-row">
        <span>
          © 2026 Plety. All rights reserved · by{' '}
          <span className="text-gray-300">Re-text</span> · Made in{' '}
          <span className="text-gray-300">Gemini</span>
        </span>
      </div>
    </footer>
  )
}

/* ---------- Page ---------- */
function Home() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <style>{globalCss}</style>
      <Navbar />
      <Hero />
      <FeatureChat />
      <FeatureTranscription />
      <Faq />
      <Footer />
    </div>
  )
}
