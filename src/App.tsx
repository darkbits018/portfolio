import { useRef, useState } from 'react'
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
      y: -85,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: { trigger: '.lc-hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    })

    gsap.utils.toArray<HTMLElement>('.lc-chapter').forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  })

  return (
    <div
      ref={scopeRef}
      className="min-h-screen bg-[#03040A] text-[#E4E9F2] font-inter antialiased selection:bg-[#9FB4FF] selection:text-[#03040A] overflow-x-hidden relative"
    >
      {/* Persistent Ambient Full-Viewport GLSL Liquid Chrome Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <LiquidChromeCanvas />
      </div>

      <CursorHalo />

      {/* Whisper-quiet Floating Header */}
      <header className="relative z-20 max-w-[1340px] mx-auto px-6 md:px-14 h-20 flex items-center justify-between">
        <span className="font-cormorant text-2xl italic tracking-tight text-[#E4E9F2]">
          {PORTFOLIO_PROFILE.name}
        </span>

        <nav className="flex items-center gap-6 sm:gap-8 text-sm text-[#7D879C]">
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
      </header>

      <main className="relative z-20">
        {/* FULL-VIEWPORT HERO OVER LIVE GLSL SCULPTURE */}
        <section className="lc-hero min-h-[calc(100vh-5rem)] max-w-[1340px] mx-auto px-6 md:px-14 pb-16 flex flex-col justify-end">
          <div className="lc-hero-title max-w-4xl space-y-6">
            <p className="text-sm text-[#9FB4FF]">{PORTFOLIO_PROFILE.location}</p>
            <h1 className="font-cormorant font-normal text-6xl sm:text-7xl lg:text-[108px] leading-[0.92] tracking-[-0.03em] text-[#E4E9F2]">
              {PORTFOLIO_PROFILE.heroLead}
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-[#E4E9F2]/80 max-w-[54ch]">
              {PORTFOLIO_PROFILE.heroCopy}
            </p>
            <div className="flex flex-wrap items-center gap-7 pt-2 text-sm">
              <a
                href="#systems"
                className="pb-1 border-b border-[#9FB4FF] text-[#E4E9F2] hover:text-[#9FB4FF] transition-colors"
              >
                Explore work
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#7D879C] hover:text-[#E4E9F2] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#7D879C] hover:text-[#E4E9F2] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.dev}
                target="_blank"
                rel="noreferrer"
                className="text-[#7D879C] hover:text-[#E4E9F2] transition-colors"
              >
                DEV
              </a>
            </div>
          </div>
        </section>

        {/* BARE OPEN-SPACE PRODUCTION CHAPTER */}
        <section
          id="systems"
          className="lc-chapter max-w-[1340px] mx-auto px-6 md:px-14 py-28 space-y-14"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm text-[#F4A6C8]">
              {PRODUCTION_EXPERIENCE.company}, {PRODUCTION_EXPERIENCE.period}
            </p>
            <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight">
              Production backend &amp; applied AI
            </h2>
          </div>

          <div className="max-w-3xl space-y-10">
            {PRODUCTION_EXPERIENCE.items.map((item) => {
              const isOpen = expandedId === item.id
              return (
                <article key={item.id} className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-wrap items-baseline justify-between gap-4 group cursor-pointer"
                  >
                    <h3 className="font-cormorant text-3xl sm:text-5xl text-[#E4E9F2] group-hover:text-[#9FB4FF] transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-sm text-[#7D879C] group-hover:text-[#F4A6C8] transition-colors">
                      {item.badge}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="space-y-2.5 pt-1 pl-1">
                      <p className="text-base leading-relaxed text-[#E4E9F2]/85 max-w-[60ch]">
                        {item.summary}
                      </p>
                      <p className="text-sm leading-relaxed text-[#E4E9F2]/65 max-w-[60ch]">
                        {item.architecture}
                      </p>
                      <p className="text-sm text-[#9FB4FF]">{item.stack.join(', ')}</p>
                    </div>
                  )}
                </article>
              )
            })}

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {PRODUCTION_EXPERIENCE.highlights.map((h) => (
                <div key={h.title} className="space-y-1.5">
                  <h4 className="font-cormorant text-2xl text-[#E4E9F2]">{h.title}</h4>
                  <p className="text-sm leading-relaxed text-[#7D879C]">{h.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BARE OPEN-SPACE INDEPENDENT BUILDS CHAPTER */}
        <section
          id="lab"
          className="lc-chapter max-w-[1340px] mx-auto px-6 md:px-14 py-24 space-y-14"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm text-[#9FB4FF]">Independent lab</p>
            <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight">
              Personal builds &amp; hardware
            </h2>
          </div>

          <div className="max-w-3xl space-y-8">
            {INDEPENDENT_BUILDS.map((build) => {
              const isOpen = expandedId === build.id
              return (
                <article key={build.id} className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : build.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-wrap items-baseline justify-between gap-4 group cursor-pointer"
                  >
                    <h3 className="font-cormorant text-3xl sm:text-4xl text-[#E4E9F2] group-hover:text-[#F4A6C8] transition-colors">
                      {build.title}
                    </h3>
                    <span className="text-sm text-[#7D879C]">{build.status}</span>
                  </button>

                  {isOpen && (
                    <div className="space-y-2.5 pt-1 pl-1">
                      <p className="text-base leading-relaxed text-[#E4E9F2]/85 max-w-[58ch]">
                        {build.problem}
                      </p>
                      <p className="text-sm leading-relaxed text-[#E4E9F2]/65 max-w-[58ch]">
                        {build.approach}
                      </p>
                      <div className="flex flex-wrap items-center gap-5 text-sm pt-1">
                        <span className="text-[#9FB4FF]">{build.stack.join(', ')}</span>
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
          className="lc-chapter max-w-[1340px] mx-auto px-6 md:px-14 py-20 space-y-12"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm text-[#F4A6C8]">Published articles</p>
            <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight">
              Technical writing
            </h2>
          </div>

          <div className="max-w-3xl space-y-9">
            {WRITING_ENTRIES.map((article) => (
              <article key={article.url} className="space-y-2">
                <p className="text-xs text-[#7D879C]">{article.context}</p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-cormorant text-2xl sm:text-3xl text-[#E4E9F2] hover:text-[#9FB4FF] transition-colors"
                >
                  {article.title}
                </a>
                <p className="text-sm leading-relaxed text-[#E4E9F2]/70 max-w-[60ch]">
                  {article.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section
          id="practice"
          className="lc-chapter max-w-[1340px] mx-auto px-6 md:px-14 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {CAPABILITIES.map((cap) => (
            <div key={cap.category} className="space-y-2">
              <h3 className="font-cormorant text-2xl text-[#9FB4FF]">{cap.category}</h3>
              <p className="text-sm leading-relaxed text-[#7D879C]">{cap.summary}</p>
            </div>
          ))}
        </section>
      </main>

      <footer
        id="contact"
        className="relative z-20 max-w-[1340px] mx-auto px-6 md:px-14 py-14 flex flex-wrap items-center justify-between gap-6 text-sm text-[#7D879C]"
      >
        <p className="font-cormorant text-xl text-[#E4E9F2]">
          {PORTFOLIO_PROFILE.name}, {PORTFOLIO_PROFILE.headline}
        </p>
        <div className="flex flex-wrap items-center gap-7">
          <a
            href={PORTFOLIO_PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#E4E9F2]"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO_PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#E4E9F2]"
          >
            LinkedIn
          </a>
          <a
            href={PORTFOLIO_PROFILE.links.dev}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#E4E9F2]"
          >
            DEV articles
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
