import { useState, useEffect } from 'react'
import Link from './Link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Compass, Sun, BookOpen, Cpu } from 'lucide-react'
import { GithubIcon } from './Icons'
import { ACCENT_THEMES, ProjectItem, ReadingMode, projects } from '../data/projects'
import { useTheme } from '../context/ThemeContext'
import MetricCounterCard from './subpage/MetricCounterCard'
import BeforeAfterSlider from './subpage/BeforeAfterSlider'
import IsometricArchitecture from './subpage/IsometricArchitecture'
import SpecFlipCards from './subpage/SpecFlipCards'
import SectionMiniMap from './subpage/SectionMiniMap'

const READING_MODE_KEY = 'ayush-reading-mode'

export default function ProjectSubpage({
  project,
  onBack,
}: {
  project: ProjectItem
  onBack?: () => void
}) {
  const { isBlueprint, toggleTheme } = useTheme()
  const accent = ACCENT_THEMES[project.accent || 'emerald']

  const currentIndex = projects.findIndex((p) => p.id === project.id)
  const nextIndex = (currentIndex + 1) % projects.length
  const nextProject = projects[nextIndex]
  const nextAccent = ACCENT_THEMES[nextProject.accent || 'emerald']

  const [readingMode, setReadingMode] = useState<ReadingMode>(() => {
    if (typeof window === 'undefined') return 'technical'
    try {
      const saved = window.localStorage.getItem(READING_MODE_KEY)
      return saved === 'overview' ? 'overview' : 'technical'
    } catch {
      return 'technical'
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(READING_MODE_KEY, readingMode)
    } catch {
      // Ignore storage errors
    }
  }, [readingMode])

  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showStickyActions, setShowStickyActions] = useState(false)

  // Reset active subsystem when navigating between projects
  useEffect(() => {
    setActiveStepIndex(0)
  }, [project.slug])

  const isOverview = readingMode === 'overview'
  const summaryText = isOverview
    ? project.plainSummary || project.tagline
    : project.technicalSummary || project.summary
  const results = project.resultsMetrics || [
    { value: project.keyMetric.split(' ')[0] || project.keyMetric, label: 'Key Metric', detail: project.keyMetric },
    { value: '100%', label: 'Reliability', detail: 'Zero unhandled errors' },
    { value: '< 50ms', label: 'Response', detail: 'Low latency under load' },
  ]
  const specs = project.engineeringSpecs || [
    { title: 'Concurrency Control', detail: 'Optimized thread scheduling and locking eliminates contention deadlocks.' },
    { title: 'Fault Tolerance', detail: 'Automated retry and compensation protocols prevent orphaned distributed state.' },
    { title: 'Data Integrity', detail: 'End-to-end auditability and mathematical validation guarantees zero state drift.' },
  ]
  const conclusionText = isOverview
    ? project.overviewConclusion || project.caseStudyConclusion || project.summary
    : project.caseStudyConclusion || project.longDescription || project.summary

  // Reading Progress Bar & Sticky Header scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100)
      }
      setShowStickyActions(window.scrollY > 280)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Keyboard navigation for architecture layers (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return

      if (e.key === 'ArrowRight') {
        setActiveStepIndex((prev) => (prev + 1) % project.lifecycle.length)
      } else if (e.key === 'ArrowLeft') {
        setActiveStepIndex((prev) => (prev - 1 + project.lifecycle.length) % project.lifecycle.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project.lifecycle.length])

  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 ${
        isBlueprint
          ? 'bg-transparent text-[#F0F6FC] selection:bg-sky-400 selection:text-[#0A192F]'
          : 'bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white'
      }`}
    >
      {/* 2.5px Accent-Tinted Reading Progress Bar pinned to top */}
      <div
        className="fixed top-0 left-0 h-[2.5px] z-50 transition-all duration-75 ease-out"
        style={{ width: `${scrollProgress}%`, backgroundColor: accent.hex }}
      />

      {/* Right-Edge Section Mini-Map */}
      <SectionMiniMap accent={accent} isBlueprint={isBlueprint} />

      {/* Sticky Quick-Actions Bar on Scroll (Includes Overview / Technical Toggle) */}
      <AnimatePresence>
        {showStickyActions && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 backdrop-blur-md border rounded-full px-3.5 sm:px-4 py-1.5 shadow-sm flex items-center gap-2.5 sm:gap-3 text-xs font-sans max-w-[95vw] ${
              isBlueprint
                ? 'bg-[#0F2544]/90 border-sky-300/30 text-[#F0F6FC]'
                : 'bg-white/90 border-neutral-200/90 text-neutral-900'
            }`}
          >
            <Link
              href="/#projects"
              onClick={onBack}
              className={`transition-colors flex items-center gap-1 font-medium cursor-pointer shrink-0 ${
                isBlueprint ? 'text-sky-200 hover:text-white' : 'text-neutral-500 hover:text-neutral-950'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Projects</span>
            </Link>

            <span className={`hidden sm:inline ${isBlueprint ? 'text-sky-300/30' : 'text-neutral-300'}`}>|</span>

            <span className="font-semibold flex items-center gap-1.5 truncate">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: accent.hex }} />
              <span className="truncate">{project.title}</span>
            </span>

            {/* Compact Overview / Technical Switch in Sticky Bar */}
            <div
              className={`inline-flex items-center p-0.5 rounded-full border text-[11px] shrink-0 ${
                isBlueprint
                  ? 'bg-[#0A192F]/80 border-sky-300/25'
                  : 'bg-neutral-100 border-neutral-200/80'
              }`}
            >
              {(['overview', 'technical'] as const).map((mode) => {
                const active = readingMode === mode
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setReadingMode(mode)}
                    className={`px-2 py-0.5 rounded-full font-medium capitalize transition-colors cursor-pointer ${
                      active
                        ? 'text-white shadow-sm'
                        : isBlueprint
                        ? 'text-sky-200/75 hover:text-white'
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                    style={active ? { backgroundColor: accent.hex } : undefined}
                  >
                    {mode}
                  </button>
                )
              })}
            </div>

            <div className="hidden xs:flex items-center gap-2.5 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium transition-colors ${
                    isBlueprint ? 'text-sky-100 hover:text-white' : 'text-neutral-700 hover:text-neutral-950'
                  }`}
                >
                  Source ↗
                </a>
              )}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-1 rounded-full hover:opacity-80 cursor-pointer"
                title={isBlueprint ? 'Switch to Light Mode' : 'Switch to Blueprint Mode'}
              >
                {isBlueprint ? (
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <Compass className="w-3.5 h-3.5 text-neutral-500" />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="mx-auto max-w-6xl px-6 py-12 space-y-12">
        
        {/* =======================================================
            Section 1: Merged 2-Column Hero + Reading Mode Toggle
           ======================================================= */}
        <header id="subpage-hero" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-end scroll-mt-24">
          
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Top Action Strip: Back link + Prominent Reading Mode Switch + Blueprint Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/#projects"
                onClick={onBack}
                className={`inline-flex items-center gap-2 text-sm font-medium font-sans transition-colors group cursor-pointer ${
                  isBlueprint ? 'text-sky-200 hover:text-white' : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span>Back to Projects</span>
              </Link>

              <div className="flex items-center gap-2">
                {/* Visible Overview <-> Technical Switcher */}
                <div
                  role="group"
                  aria-label="Explanation detail level"
                  className={`inline-flex items-center p-1 rounded-full border text-xs font-sans ${
                    isBlueprint
                      ? 'bg-[#0F2544]/90 border-sky-300/30'
                      : 'bg-neutral-100 border-neutral-200/90'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setReadingMode('overview')}
                    className={`relative px-3 py-1 rounded-full font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      readingMode === 'overview'
                        ? 'text-white'
                        : isBlueprint
                        ? 'text-sky-200/80 hover:text-white'
                        : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                  >
                    {readingMode === 'overview' && (
                      <motion.span
                        layoutId="readingModePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full shadow-sm"
                        style={{ backgroundColor: accent.hex }}
                      />
                    )}
                    <BookOpen className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">Overview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReadingMode('technical')}
                    className={`relative px-3 py-1 rounded-full font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      readingMode === 'technical'
                        ? 'text-white'
                        : isBlueprint
                        ? 'text-sky-200/80 hover:text-white'
                        : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                  >
                    {readingMode === 'technical' && (
                      <motion.span
                        layoutId="readingModePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full shadow-sm"
                        style={{ backgroundColor: accent.hex }}
                      />
                    )}
                    <Cpu className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">Technical</span>
                  </button>
                </div>

                {/* Blueprint Theme Toggle */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                    isBlueprint
                      ? 'bg-[#0F2544]/85 border-sky-300/30 text-sky-200 hover:text-white'
                      : 'bg-white border-neutral-200 text-neutral-600 hover:text-neutral-950 shadow-sm'
                  }`}
                  title={isBlueprint ? 'Switch to Light Editorial theme' : 'Switch to Dark Blueprint theme'}
                >
                  {isBlueprint ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Compass className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider">
                    {isBlueprint ? 'Light' : 'Blueprint'}
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <p
                className="text-xs font-semibold tracking-wider uppercase font-sans flex items-center gap-2"
                style={{ color: accent.hex }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent.hex }} />
                <span>{project.category || project.tag}</span>
              </p>

              {/* Morphing Shared-Element Title */}
              <motion.h1
                layoutId={`project-title-${project.slug}`}
                transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                className={`text-4xl sm:text-5xl font-semibold tracking-tight font-sans ${
                  isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
                }`}
              >
                {project.title}
              </motion.h1>

              <p
                className={`text-base sm:text-lg font-sans leading-relaxed max-w-xl ${
                  isBlueprint ? 'text-sky-100/80' : 'text-neutral-600'
                }`}
              >
                {summaryText}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 font-sans">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors shadow-sm cursor-pointer ${
                    isBlueprint
                      ? 'bg-sky-400 text-[#0A192F] hover:bg-sky-300 font-semibold'
                      : 'bg-neutral-900 text-white hover:bg-neutral-800'
                  }`}
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Source ↗</span>
                </a>
              )}
              {project.demoUrl && project.demoUrl !== '#' && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 border px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors shadow-sm cursor-pointer ${
                    isBlueprint
                      ? 'bg-[#0F2544]/85 text-[#F0F6FC] border-sky-300/30 hover:bg-[#133059]'
                      : 'bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  <span>Watch Demo ↗</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column (5 cols): Live Counting Metrics + Drawing Sparklines + Stack */}
          <div className="lg:col-span-5">
            <MetricCounterCard
              metrics={results}
              tags={project.tags}
              accent={accent}
              isBlueprint={isBlueprint}
              projectSlug={project.slug}
            />
          </div>

        </header>

        {/* =======================================================
            Section 2: Interactive Weighty Before vs After Slider
           ======================================================= */}
        <section id="subpage-problem" className="scroll-mt-24">
          <BeforeAfterSlider
            project={project}
            accent={accent}
            isBlueprint={isBlueprint}
            readingMode={readingMode}
          />
        </section>

        {/* =======================================================
            Section 3: Bespoke Isometric Architecture + Flip Specs
           ======================================================= */}
        <section id="subpage-architecture" className="space-y-6 pt-2 scroll-mt-24">
          <IsometricArchitecture
            project={project}
            accent={accent}
            isBlueprint={isBlueprint}
            readingMode={readingMode}
            activeLayerIndex={activeStepIndex}
            setActiveLayerIndex={setActiveStepIndex}
          />

          <SpecFlipCards
            specs={specs}
            accent={accent}
            isBlueprint={isBlueprint}
            readingMode={readingMode}
          />
        </section>

        {/* =======================================================
            Section 4: Takeaways & Next Project Footer
           ======================================================= */}
        <section id="subpage-takeaways" className="space-y-6 pt-2 scroll-mt-24">
          <div
            className={`rounded-2xl border p-6 sm:p-7 font-sans leading-relaxed space-y-1.5 ${
              isBlueprint
                ? 'bg-[#0F2544]/75 border-sky-300/20 text-sky-100/90'
                : 'bg-neutral-50/70 border-neutral-200/60 text-neutral-700'
            }`}
          >
            <span
              className="text-xs font-semibold tracking-wider uppercase font-sans block mb-1"
              style={{ color: accent.hex }}
            >
              Takeaways &amp; Key Learnings
            </span>
            <p className="text-sm sm:text-base leading-relaxed">
              {conclusionText}
            </p>
          </div>

          {/* Next Project Link */}
          <div
            className={`pt-6 border-t ${
              isBlueprint ? 'border-sky-300/20' : 'border-neutral-200/60'
            }`}
          >
            <Link
              href={`/projects/${nextProject.slug}`}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-3 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <div>
                <span
                  className={`text-xs font-semibold uppercase tracking-wider font-sans block mb-1 ${
                    isBlueprint ? 'text-sky-300/75 font-mono' : 'text-neutral-400'
                  }`}
                >
                  Next Project
                </span>
                <span
                  className={`text-2xl sm:text-3xl font-semibold tracking-tight font-sans transition-colors flex items-center gap-3 ${
                    isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full transition-transform group-hover:scale-125"
                    style={{ backgroundColor: nextAccent.hex }}
                  />
                  <span>{nextProject.title}</span>
                </span>
              </div>
              <div
                className="inline-flex items-center gap-1.5 text-sm font-medium font-sans transition-colors"
                style={{ color: nextAccent.hex }}
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </div>
        </section>

      </main>
    </div>
  )
}
