import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Github, Linkedin, Minus, Plus } from 'lucide-react'
import {
  ABOUT_SECTION,
  CAPABILITIES,
  INDEPENDENT_BUILDS,
  PORTFOLIO_PROFILE,
  WRITING_ENTRIES,
} from '../data/portfolioData'
import { useLenisGsap } from '../hooks/useLenisGsap'

export function HomePage() {
  const scopeRef = useRef<HTMLDivElement | null>(null)
  const [expandedId, setExpandedId] = useState<string>(INDEPENDENT_BUILDS[0]?.id ?? '')
  const { hash } = useLocation()

  useLenisGsap(scopeRef, ({ gsap }) => {
    gsap.set('.lc-prism-backdrop', { opacity: 1 })

    gsap.to('.lc-hero-title', {
      y: -56,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: '.lc-hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    })

    gsap.to('.lc-prism-backdrop', {
      opacity: 0.42,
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

  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [hash])

  const socials = [
    {
      name: 'GitHub',
      handle: '@darkbits018',
      url: PORTFOLIO_PROFILE.links.github,
      accent: 'hover:border-[#BEF264]/70 hover:shadow-[0_0_24px_-6px_rgba(190,242,100,0.35)]',
      dot: 'bg-[#BEF264]',
      Icon: Github,
    },
    {
      name: 'LinkedIn',
      handle: '@abhaygp',
      url: PORTFOLIO_PROFILE.links.linkedin,
      accent: 'hover:border-[#FF7A4D]/70 hover:shadow-[0_0_24px_-6px_rgba(255,122,77,0.35)]',
      dot: 'bg-[#FF7A4D]',
      Icon: Linkedin,
    },
    {
      name: 'DEV',
      handle: '@holygrimm',
      url: PORTFOLIO_PROFILE.links.dev,
      accent: 'hover:border-[#BEF264]/70 hover:shadow-[0_0_24px_-6px_rgba(190,242,100,0.35)]',
      dot: 'bg-[#BEF264]',
      Icon: BookOpen,
    },
  ]

  return (
    <div ref={scopeRef}>
      {/* FULL-VIEWPORT HERO */}
      <section className="lc-hero min-h-[calc(100vh-5rem)] max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 pb-16 pt-16 flex flex-col justify-end">
        <div className="lc-hero-title max-w-2xl space-y-6">
          <p className="text-sm font-medium text-[#BEF264]">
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
              href="#lab"
              className="pb-1 border-b border-[#BEF264] text-[#F1F5FB] font-medium hover:text-[#BEF264] transition-colors"
            >
              Explore builds
            </a>
            <Link
              to="/work-experience"
              className="pb-1 border-b border-[#FF7A4D] text-[#FF7A4D] font-medium hover:text-[#F1F5FB] hover:border-[#F1F5FB] transition-colors"
            >
              Work Experience
            </Link>
            {PORTFOLIO_PROFILE.resumeUrl && (
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#A8B3C9] hover:text-[#BEF264] transition-colors"
              >
                Résumé
              </a>
            )}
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
          </div>
        </div>
      </section>

      {/* BARE OPEN-SPACE INDEPENDENT BUILDS CHAPTER */}
      <section
        id="lab"
        className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-24 md:py-28 space-y-12"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-[#BEF264]">Independent lab</p>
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
                  <h3 className="font-cormorant text-3xl sm:text-4xl text-[#F1F5FB] group-hover:text-[#FF7A4D] transition-colors">
                    {build.title}
                  </h3>
                  <span className="inline-flex items-center gap-3 text-sm text-[#A8B3C9] group-hover:text-[#E4E9F2] transition-colors">
                    <span>{build.status}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#FF7A4D]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#A8B3C9] group-hover:text-[#FF7A4D]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="space-y-3 pt-4 pl-1">
                    <p className="text-base leading-relaxed text-[#E4E9F2] max-w-[58ch]">
                      {build.problem}
                    </p>
                    <p className="text-sm leading-relaxed text-[#B6C0D4] max-w-[58ch]">
                      {build.approach}
                    </p>
                    {build.image && (
                      <img
                        src={build.image}
                        alt={build.title}
                        className="mt-3 max-h-72 w-auto border border-white/10 object-cover"
                      />
                    )}
                    <div className="flex flex-wrap items-center gap-5 text-sm pt-1">
                      <span className="text-[#BEF264] font-medium">{build.stack.join(', ')}</span>
                      {build.links?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="pb-0.5 border-b border-[#FF7A4D] text-[#FF7A4D] hover:text-white transition-colors"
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

      {/* COMPACT OBSIDIAN-GLASS SOCIALS BAR (ABOVE WRITING) */}
      <section
        id="socials"
        className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-8"
      >
        <div className="max-w-3xl flex flex-col gap-4 border-y border-white/[0.08] py-5">
          <div className="flex items-baseline gap-3">
            <h2 className="font-cormorant text-2xl sm:text-3xl text-[#F1F5FB]">Socials</h2>
            <span className="text-xs text-[#A8B3C9]">Find me online</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socials.map(({ name, handle, url, accent, dot, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                className={`group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#070A14]/80 backdrop-blur-md px-4 py-2 text-xs transition-all duration-200 hover:-translate-y-0.5 ${accent}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                <Icon className="w-3.5 h-3.5 text-[#E4E9F2]" />
                <span className="font-medium text-[#F1F5FB]">{name}</span>
                <span className="text-[#A8B3C9] hidden md:inline">{handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A8B3C9] group-hover:text-[#F1F5FB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL WRITING */}
      <section
        id="writing"
        className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-20 space-y-10"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-[#FF7A4D]">Published articles</p>
          <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight text-[#F1F5FB]">
            Technical writing
          </h2>
        </div>

        <div className="max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {WRITING_ENTRIES.map((article) => (
            <article key={article.url} className="py-7 space-y-2">
              <p className="text-xs text-[#BEF264]">{article.context}</p>
              <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block font-cormorant text-2xl sm:text-3xl text-[#F1F5FB] hover:text-[#BEF264] transition-colors"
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

      {/* ABOUT */}
      <section
        id="about"
        className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-20 space-y-8"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-[#FF7A4D]">{PORTFOLIO_PROFILE.name}</p>
          <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight text-[#F1F5FB]">
            About
          </h2>
        </div>

        <div className="max-w-4xl border-t border-white/[0.08] pt-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <p className="md:col-span-8 text-base sm:text-lg leading-relaxed text-[#CBD4E6] max-w-[60ch]">
              {ABOUT_SECTION.summary}
            </p>

            {ABOUT_SECTION.photo && (
              <div className="md:col-span-4 flex md:justify-end">
                <div className="relative w-52 sm:w-56 flex items-end justify-center">
                  {/* Subtle ambient rim glow behind silhouette matching 3D prism */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-55"
                    style={{
                      background:
                        'radial-gradient(circle at 38% 35%, rgba(255,122,77,0.22) 0%, rgba(190,242,100,0.16) 52%, transparent 78%)',
                    }}
                  />
                  <img
                    src={ABOUT_SECTION.photo}
                    alt={PORTFOLIO_PROFILE.name}
                    className="relative z-10 w-full h-auto object-contain select-none contrast-[1.06] brightness-[0.92] saturate-[0.82] transition-all duration-500 hover:brightness-100 hover:saturate-100"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/[0.08] pt-8 space-y-6">
            <h3 className="font-cormorant text-3xl text-[#F1F5FB]">Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CAPABILITIES.map((cap) => (
                <div key={cap.category} className="space-y-2">
                  <h4 className="text-sm font-medium text-[#BEF264]">{cap.category}</h4>
                  <p className="text-sm leading-relaxed text-[#A8B3C9]">{cap.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT ME SECTION */}
      <section
        id="contact"
        className="lc-chapter max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-20 space-y-8"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-[#FF7A4D]">Get in touch</p>
          <h2 className="font-cormorant font-normal text-4xl sm:text-6xl leading-none tracking-tight text-[#F1F5FB]">
            Contact
          </h2>
        </div>

        <div className="max-w-3xl border-t border-white/[0.08] pt-8 space-y-5">
          <p className="text-base leading-relaxed text-[#CBD4E6] max-w-[54ch]">
            Open to conversations around Python backend engineering, applied AI systems, and
            interesting hardware or software collaborations.
          </p>
          {PORTFOLIO_PROFILE.email && (
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-block font-cormorant text-3xl sm:text-5xl text-[#F1F5FB] border-b border-[#BEF264] pb-1 hover:text-[#BEF264] transition-colors"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
