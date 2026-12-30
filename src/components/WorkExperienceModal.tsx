import { useEffect } from 'react'
import { X } from 'lucide-react'
import { PRODUCTION_EXPERIENCE } from '../data/portfolioData'

interface WorkExperienceModalProps {
  open: boolean
  onClose: () => void
}

/**
 * Dedicated Work Experience overlay triggered from navigation/hero so it stays
 * completely outside the main vertical scroll flow.
 */
export function WorkExperienceModal({ open, onClose }: WorkExperienceModalProps) {
  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-experience-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03040A]/85 backdrop-blur-xl p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-[#070913]/95 border border-white/12 px-6 sm:px-12 py-10 sm:py-12 space-y-12 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-6 border-b border-white/[0.08] pb-7">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#FF7A4D]">Work Experience</p>
            <h2
              id="work-experience-title"
              className="font-cormorant font-normal text-4xl sm:text-5xl leading-none text-[#F1F5FB]"
            >
              {PRODUCTION_EXPERIENCE.company}
            </h2>
            <p className="text-sm text-[#A8B3C9]">
              {PRODUCTION_EXPERIENCE.role} · {PRODUCTION_EXPERIENCE.location} ·{' '}
              {PRODUCTION_EXPERIENCE.period}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Work Experience"
            className="p-2.5 border border-white/15 text-[#A8B3C9] hover:text-[#F1F5FB] hover:border-[#BEF264] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Production Systems */}
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {PRODUCTION_EXPERIENCE.items.map((item) => (
            <article key={item.id} className="py-7 first:pt-0 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-cormorant text-3xl sm:text-4xl text-[#F1F5FB]">
                  {item.title}
                </h3>
                <span className="text-sm text-[#FF7A4D]">{item.badge}</span>
              </div>
              <p className="text-base leading-relaxed text-[#E4E9F2] max-w-[64ch]">
                {item.summary}
              </p>
              <p className="text-sm leading-relaxed text-[#B6C0D4] max-w-[64ch]">
                {item.architecture}
              </p>
              <p className="text-sm font-medium text-[#BEF264]">{item.stack.join(', ')}</p>
            </article>
          ))}
        </div>

        {/* Selected Engineering Work */}
        <div className="space-y-5">
          <h3 className="text-sm font-medium text-[#BEF264]">Selected engineering work</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
            {PRODUCTION_EXPERIENCE.highlights.map((h) => (
              <div key={h.title} className="space-y-1.5">
                <h4 className="font-cormorant text-2xl text-[#F1F5FB]">{h.title}</h4>
                <p className="text-sm leading-relaxed text-[#A8B3C9]">{h.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Earlier Internship */}
        <div className="border-t border-white/[0.08] pt-7 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-cormorant text-2xl sm:text-3xl text-[#F1F5FB]">
              {PRODUCTION_EXPERIENCE.earlierRole.title}
            </h3>
            <span className="text-sm text-[#A8B3C9]">
              {PRODUCTION_EXPERIENCE.earlierRole.period}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#B6C0D4] max-w-[64ch]">
            {PRODUCTION_EXPERIENCE.earlierRole.summary}
          </p>
          <p className="text-sm text-[#BEF264]">
            {PRODUCTION_EXPERIENCE.earlierRole.stack.join(', ')}
          </p>
        </div>
      </div>
    </div>
  )
}
