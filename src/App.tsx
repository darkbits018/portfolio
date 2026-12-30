import { useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { CursorHalo } from './components/CursorHalo'
import { LiquidChromeCanvas } from './components/LiquidChromeCanvas'
import {
  CAPABILITIES,
  INDEPENDENT_BUILDS,
  PORTFOLIO_PROFILE,
  PRODUCTION_EXPERIENCE,
  WRITING_ENTRIES,
} from './data/portfolioData'
import { useLenisGsap } from './hooks/useLenisGsap'

export function App() {
  const scopeRef = useRef<HTMLDivElement | null>(null)
  const [expandedId, setExpandedId] = useState<string>(PRODUCTION_EXPERIENCE.items[0].id)

  useLenisGsap(scopeRef, ({ gsap }) => {
    gsap.to('.lc-hero-title', {
      y: -56,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: '.lc-hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    })

    gsap.utils.toArray<HTMLElement>('.lc-chapter').forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  })

  return (
    <div
      ref={scopeRef}
      className="min-h-screen bg-[#03040A] text-[#E4E9F2] font-inter antialiased selection:bg-[#9FB4FF] selection:text-[#03040A] overflow-x-clip relative"
    >
      {/* Persistent Ambient Full-Viewport GLSL Liquid Chrome Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <LiquidChromeCanvas />
      </div>

      {/* Asymmetric protective dark vignette so foreground typography always reads cleanly */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 78% 24%, rgba(3,4,10,0.08) 0%, rgba(3,4,10,0.72) 48%, rgba(3,4,10,0.94) 82%), linear-gradient(to top, rgba(3,4,10,0.92) 0%, rgba(3,4,10,0.52) 55%, rgba(3,4,10,0.35) 100%)',
        }}
      />

      <CursorHalo />

      {/* Sticky Translucent Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#03040A]/75 backdrop-blur-md">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="#"
            className="font-cormorant text-xl sm:text-2xl italic tracking-tight text-[#E4E9F2] whitespace-nowrap shrink-0"
          >
            {PORTFOLIO_PROFILE.name}
          </a>

          <nav className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm text-[#A8B3C9]">
            <a href="#systems" className="hover:text-[#E4E9F2] transition-colors">
              Systems
            </a>
            <a href="#lab" className="hover:text-[#E4E9F2] transition-colors">
              Builds
            </a>
            <a href="#writing" className="hover:text-[#E4E9F2] transition-colors">
              Writing
            </a>
            <a href="#practice" className="hidden sm:inline hover:text-[#E4E9F2] transition-colors">
              Capabilities
            </a>
            <a href="#contact" className="hover:text-[#F4A6C8] transition-colors">
              Links
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-20">
        {/* FULL-VIEWPORT HERO */}
        <section className="lc-hero min-h-[calc(100vh-5rem)] max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 pb-16 pt-16 flex flex-col justify-end">
          <div className="lc-hero-title max-w-2xl space-y-6">
            <p className="text-sm font-medium text-[#9FB4FF]">
              {PORTFOLIO_PROFILE.headline} · {PORTFOLIO_PROFILE.location}
            </p>
            <h1 className="font-cormorant font-normal text-5xl sm:text-7xl lg:text-[104px] leading-[0.94] tracking-[-0.03em] text-[#F1F5FB]">
              {PORTFOLIO_PROFILE.heroLead}
            </h1>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[#CBD4E6] max-w-[52ch]">
              {PORTFOLIO_PROFILE.heroCopy}
            </p>
            <div className="flex flex-wrap items-center gap-6 sm:gap-7 pt-2 text-sm">
              <a
                href="#systems"
                className="pb-1 border-b border-[#9FB4FF] text-[#F1F5FB] font-medium hover:text-[#9FB4FF] transition-colors"
              >
                Explore work
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#A8B3C9] hover:text-[#F1F5FB] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#A8B3C9] hover:text-[#F1F5FB] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.dev}
                target="_blank"
                rel="noreferrer"
                className="text-[#A8B3C9] hover:text-[#F1F5FB] transition-colors"
              >
                DEV
              </a>
            </div>
          </div>
        </section>

        {/* BARE OPEN-SPACE PRODUCTION CHAPTER */}
        <section
          id="systems"
          className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-24 md:py-28 space-y-12"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#F4A6C8]">
              {PRODUCTION_EXPERIENCE.company}, {PRODUCTION_EXPERIENCE.period}
            </p>
            <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight text-[#F1F5FB]">
              Production backend &amp; applied AI
            </h2>
          </div>

          <div className="max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PRODUCTION_EXPERIENCE.items.map((item) => {
              const isOpen = expandedId === item.id
              return (
                <article key={item.id} className="py-7">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-wrap items-center justify-between gap-4 group cursor-pointer"
                  >
                    <h3 className="font-cormorant text-3xl sm:text-5xl text-[#F1F5FB] group-hover:text-[#9FB4FF] transition-colors">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-3 text-sm text-[#A8B3C9] group-hover:text-[#F4A6C8] transition-colors">
                      <span>{item.badge}</span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#9FB4FF]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#A8B3C9] group-hover:text-[#F4A6C8]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="space-y-3 pt-4 pl-1">
                      <p className="text-base leading-relaxed text-[#E4E9F2] max-w-[60ch]">
                        {item.summary}
                      </p>
                      <p className="text-sm leading-relaxed text-[#B6C0D4] max-w-[60ch]">
                        {item.architecture}
                      </p>
                      <p className="text-sm font-medium text-[#9FB4FF]">
                        {item.stack.join(', ')}
                      </p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <div className="max-w-3xl pt-2 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {PRODUCTION_EXPERIENCE.highlights.map((h) => (
              <div key={h.title} className="space-y-1.5">
                <h4 className="font-cormorant text-2xl text-[#F1F5FB]">{h.title}</h4>
                <p className="text-sm leading-relaxed text-[#A8B3C9]">{h.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BARE OPEN-SPACE INDEPENDENT BUILDS CHAPTER */}
        <section
          id="lab"
          className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-20 md:py-24 space-y-12"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#9FB4FF]">Independent lab</p>
            <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight text-[#F1F5FB]">
              Personal builds &amp; hardware
            </h2>
          </div>

          <div className="max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {INDEPENDENT_BUILDS.map((build) => {
              const isOpen = expandedId === build.id
              return (
                <article key={build.id} className="py-6">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : build.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-wrap items-center justify-between gap-4 group cursor-pointer"
                  >
                    <h3 className="font-cormorant text-3xl sm:text-4xl text-[#F1F5FB] group-hover:text-[#F4A6C8] transition-colors">
                      {build.title}
                    </h3>
                    <span className="inline-flex items-center gap-3 text-sm text-[#A8B3C9] group-hover:text-[#E4E9F2] transition-colors">
                      <span>{build.status}</span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#F4A6C8]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#A8B3C9] group-hover:text-[#F4A6C8]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="space-y-2.5 pt-4 pl-1">
                      <p className="text-base leading-relaxed text-[#E4E9F2] max-w-[58ch]">
                        {build.problem}
                      </p>
                      <p className="text-sm leading-relaxed text-[#B6C0D4] max-w-[58ch]">
                        {build.approach}
                      </p>
                      <div className="flex flex-wrap items-center gap-5 text-sm pt-1">
                        <span className="text-[#9FB4FF] font-medium">{build.stack.join(', ')}</span>
                        {build.links?.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="pb-0.5 border-b border-[#F4A6C8] text-[#F4A6C8] hover:text-white transition-colors"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        {/* TECHNICAL WRITING */}
        <section
          id="writing"
          className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-20 space-y-10"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#F4A6C8]">Published articles</p>
            <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight text-[#F1F5FB]">
              Technical writing
            </h2>
          </div>

          <div className="max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {WRITING_ENTRIES.map((article) => (
              <article key={article.url} className="py-7 space-y-2">
                <p className="text-xs text-[#9FB4FF]">{article.context}</p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-cormorant text-2xl sm:text-3xl text-[#F1F5FB] hover:text-[#9FB4FF] transition-colors"
                >
                  {article.title}
                </a>
                <p className="text-sm leading-relaxed text-[#B6C0D4] max-w-[60ch]">
                  {article.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section
          id="practice"
          className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-20"
        >
          <div className="max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {CAPABILITIES.map((cap) => (
              <div key={cap.category} className="space-y-2">
                <h3 className="font-cormorant text-2xl text-[#9FB4FF]">{cap.category}</h3>
                <p className="text-sm leading-relaxed text-[#A8B3C9]">{cap.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="relative z-20 border-t border-white/[0.08] max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-12 flex flex-wrap items-center justify-between gap-6 text-sm text-[#A8B3C9]"
      >
        <p className="font-cormorant text-xl text-[#F1F5FB]">
          {PORTFOLIO_PROFILE.name}, {PORTFOLIO_PROFILE.headline}
        </p>
        <div className="flex flex-wrap items-center gap-7">
          <a
            href={PORTFOLIO_PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F1F5FB] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO_PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F1F5FB] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PORTFOLIO_PROFILE.links.dev}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F1F5FB] transition-colors"
          >
            DEV articles
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
