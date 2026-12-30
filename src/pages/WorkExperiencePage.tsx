import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PRODUCTION_EXPERIENCE } from '../data/portfolioData'
import { useLenisGsap } from '../hooks/useLenisGsap'

export function WorkExperiencePage() {
  const scopeRef = useRef<HTMLDivElement | null>(null)
  const headingWrapRef = useRef<HTMLDivElement | null>(null)
  const companyHeadingRef = useRef<HTMLHeadingElement | null>(null)

  useLenisGsap(scopeRef, ({ gsap }) => {
    gsap.set('.lc-prism-backdrop', { opacity: 0.38 })

    gsap.from('.we-reveal', {
      y: 26,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power2.out',
      immediateRender: false,
    })
  })

  // Keep company name strictly single-line regardless of length or viewport width
  useEffect(() => {
    const wrap = headingWrapRef.current
    const heading = companyHeadingRef.current
    if (!wrap || !heading) return

    const fitSingleLine = () => {
      const maxFont = Math.min(72, Math.max(26, wrap.clientWidth * 0.065))
      heading.style.fontSize = `${maxFont}px`
      const available = wrap.clientWidth
      const needed = heading.scrollWidth
      if (needed > available && available > 0) {
        const scaled = Math.max(14, Math.floor(maxFont * (available / needed) * 0.99))
        heading.style.fontSize = `${scaled}px`
      }
    }

    fitSingleLine()
    document.fonts?.ready?.then(fitSingleLine)

    const ro = new ResizeObserver(fitSingleLine)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [])

  const [primaryRole, ...earlierRoles] = PRODUCTION_EXPERIENCE.roles

  return (
    <div
      ref={scopeRef}
      className="max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 py-14 md:py-20 space-y-16"
    >
      <div className="we-reveal space-y-6 w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-[#A8B3C9] hover:text-[#BEF264] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>

        <div ref={headingWrapRef} className="space-y-3 pt-2 w-full">
          <p className="text-sm font-medium text-[#FF7A4D]">Work Experience</p>
          <h1
            ref={companyHeadingRef}
            className="font-cormorant font-normal leading-[1.02] tracking-[-0.025em] text-[#F1F5FB] whitespace-nowrap"
          >
            {PRODUCTION_EXPERIENCE.company}
          </h1>
          {primaryRole && (
            <p className="text-base sm:text-lg text-[#A8B3C9] max-w-3xl">
              {primaryRole.title} · {PRODUCTION_EXPERIENCE.location} · {primaryRole.period}
            </p>
          )}
        </div>
      </div>

      {/* Core Production Systems */}
      <section className="we-reveal max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {PRODUCTION_EXPERIENCE.items.map((item) => (
          <article key={item.id} className="py-9 space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-cormorant text-3xl sm:text-5xl text-[#F1F5FB]">{item.title}</h2>
              <span className="text-sm font-medium text-[#FF7A4D]">{item.badge}</span>
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-[#E4E9F2] max-w-[62ch]">
              {item.summary}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#B6C0D4] max-w-[62ch]">
              {item.architecture}
            </p>
            <p className="text-sm font-medium text-[#BEF264] pt-1">{item.stack.join(', ')}</p>
          </article>
        ))}
      </section>

      {/* Selected Engineering Work */}
      <section className="we-reveal max-w-3xl space-y-6">
        <h2 className="text-sm font-medium text-[#BEF264]">Selected engineering work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {PRODUCTION_EXPERIENCE.highlights.map((h) => (
            <div key={h.title} className="space-y-2">
              <h3 className="font-cormorant text-2xl sm:text-3xl text-[#F1F5FB]">{h.title}</h3>
              <p className="text-sm leading-relaxed text-[#A8B3C9]">{h.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Earlier Roles at Rayabhari Technologies */}
      {earlierRoles.length > 0 && (
        <section className="we-reveal max-w-3xl border-t border-white/[0.08] pt-10 space-y-8">
          {earlierRoles.map((role) => (
            <div key={role.title} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#F1F5FB]">
                  {role.title} — {PRODUCTION_EXPERIENCE.company}
                </h2>
                <span className="text-sm text-[#A8B3C9]">{role.period}</span>
              </div>
              {role.summary && (
                <p className="text-base leading-relaxed text-[#B6C0D4] max-w-[62ch]">
                  {role.summary}
                </p>
              )}
              {role.stack && role.stack.length > 0 && (
                <p className="text-sm font-medium text-[#BEF264]">{role.stack.join(', ')}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education & Publications */}
      <section className="we-reveal max-w-3xl border-t border-white/[0.08] pt-10 space-y-10">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#FF7A4D]">Education</p>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#F1F5FB]">
            {PRODUCTION_EXPERIENCE.education.degree}
          </h2>
          <p className="text-sm sm:text-base text-[#A8B3C9]">
            {PRODUCTION_EXPERIENCE.education.institution} · {PRODUCTION_EXPERIENCE.education.period}
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-medium text-[#BEF264]">Publications</p>
          {PRODUCTION_EXPERIENCE.publications.map((pub) => (
            <article key={pub.title} className="space-y-1.5">
              <p className="text-xs text-[#A8B3C9]">{pub.venue}</p>
              {pub.url ? (
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-cormorant text-2xl sm:text-3xl text-[#F1F5FB] hover:text-[#BEF264] transition-colors"
                >
                  {pub.title}
                </a>
              ) : (
                <h3 className="font-cormorant text-2xl sm:text-3xl text-[#F1F5FB]">{pub.title}</h3>
              )}
              {pub.note && <p className="text-sm text-[#B6C0D4]">{pub.note}</p>}
            </article>
          ))}
        </div>

        {/* Certifications (kept off the main scroll) */}
        <div className="space-y-5">
          <p className="text-sm font-medium text-[#FF7A4D]">Certifications &amp; coursework</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PRODUCTION_EXPERIENCE.certifications.map((cert) => (
              <div key={cert.title} className="space-y-1.5">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block font-cormorant text-2xl text-[#F1F5FB] hover:text-[#BEF264] transition-colors"
                  >
                    {cert.title}
                  </a>
                ) : (
                  <h3 className="font-cormorant text-2xl text-[#F1F5FB]">{cert.title}</h3>
                )}
                <p className="text-sm text-[#A8B3C9]">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
