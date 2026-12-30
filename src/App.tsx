import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CursorHalo } from './components/CursorHalo'
import { PrismClusterCanvas } from './components/PrismClusterCanvas'
import { PORTFOLIO_PROFILE } from './data/portfolioData'
import { HomePage } from './pages/HomePage'
import { WorkExperiencePage } from './pages/WorkExperiencePage'

function PortfolioLayout() {
  const { pathname } = useLocation()
  const isWorkPage = pathname === '/work-experience'

  return (
    <div className="min-h-screen bg-[#03040A] text-[#E4E9F2] font-inter antialiased selection:bg-[#BEF264] selection:text-[#03040A] overflow-x-clip relative flex flex-col">
      {/* Persistent Full-Viewport Proper 3D Obsidian & Frosted-Glass Prism Cluster */}
      <div className="lc-prism-backdrop fixed inset-0 z-0 pointer-events-none">
        <PrismClusterCanvas />
      </div>

      {/* Asymmetric protective dark vignette so foreground typography always reads cleanly */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 78% 30%, rgba(3,4,10,0.04) 0%, rgba(3,4,10,0.68) 46%, rgba(3,4,10,0.92) 80%), linear-gradient(to top, rgba(3,4,10,0.88) 0%, rgba(3,4,10,0.45) 55%, rgba(3,4,10,0.32) 100%)',
        }}
      />

      <CursorHalo />

      {/* Sticky Translucent Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#03040A]/75 backdrop-blur-md">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 md:px-14 h-16 md:h-20 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="font-cormorant text-xl sm:text-2xl italic tracking-tight text-[#E4E9F2] whitespace-nowrap shrink-0"
          >
            {PORTFOLIO_PROFILE.name}
          </Link>

          <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-[#A8B3C9]">
            <Link
              to="/work-experience"
              className={`transition-colors whitespace-nowrap ${
                isWorkPage ? 'text-[#F1F5FB] font-medium' : 'text-[#FF7A4D] hover:text-[#F1F5FB]'
              }`}
            >
              Work Experience
            </Link>
            <Link to="/#lab" className="hover:text-[#E4E9F2] transition-colors">
              Builds
            </Link>
            <Link to="/#writing" className="hover:text-[#E4E9F2] transition-colors">
              Writing
            </Link>
            <Link to="/#about" className="hidden sm:inline hover:text-[#E4E9F2] transition-colors">
              About
            </Link>
            <Link
              to="/#practice"
              className="hidden md:inline hover:text-[#E4E9F2] transition-colors"
            >
              Capabilities
            </Link>
            <Link to="/#contact" className="hover:text-[#BEF264] transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-20 flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work-experience" element={<WorkExperiencePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="relative z-20 border-t border-white/[0.08] max-w-[1340px] w-full mx-auto px-5 sm:px-8 md:px-14 py-12 flex flex-wrap items-center justify-between gap-6 text-sm text-[#A8B3C9]">
        <div className="space-y-1">
          <p className="font-cormorant text-2xl text-[#F1F5FB]">{PORTFOLIO_PROFILE.name}</p>
          <p className="text-sm text-[#A8B3C9]">{PORTFOLIO_PROFILE.headline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 sm:gap-7">
          {PORTFOLIO_PROFILE.email && (
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="text-[#E4E9F2] hover:text-[#BEF264] transition-colors"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
          )}
          <Link to="/work-experience" className="hover:text-[#FF7A4D] transition-colors">
            Work Experience
          </Link>
          {PORTFOLIO_PROFILE.resumeUrl && (
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#BEF264] transition-colors"
            >
              Résumé
            </a>
          )}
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

export function App() {
  return (
    <BrowserRouter>
      <PortfolioLayout />
    </BrowserRouter>
  )
}

export default App
