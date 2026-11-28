import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import LottieMascot from './LottieMascot'
import DotGridRipple from './DotGridRipple'
import { useTheme } from '../context/ThemeContext'

export default function Hero() {
  const { isBlueprint } = useTheme()
  const heroRef = useRef<HTMLElement | null>(null)

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative pt-28 pb-20 md:pt-36 md:pb-28 border-b overflow-hidden transition-colors duration-300 ${
        isBlueprint
          ? 'border-sky-300/20 bg-transparent'
          : 'border-zinc-200/80 bg-white'
      }`}
    >
      {/* Interactive WebGL Dot-Grid Ripple Field (non-blocking) */}
      <DotGridRipple isBlueprint={isBlueprint} containerRef={heroRef} />

      {/* Soft Radial Ambient Glow Behind Mascot */}
      <div
        className={`absolute top-1/2 right-[5%] -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-3xl pointer-events-none ${
          isBlueprint
            ? 'bg-gradient-to-tr from-sky-400/15 via-cyan-300/10 to-transparent'
            : 'bg-gradient-to-tr from-emerald-100/40 via-teal-50/20 to-transparent'
        }`}
      />

      {/* Architectural Blueprint Drafting Annotations (Blueprint mode only) */}
      {isBlueprint && (
        <div className="max-w-6xl mx-auto px-6 relative pointer-events-none hidden md:block">
          <span className="absolute -top-8 left-6 font-mono text-[10px] tracking-widest text-sky-300/60">
            + DWG-01 // SYSTEMS PORTFOLIO REV 2026
          </span>
          <span className="absolute -top-8 right-6 font-mono text-[10px] tracking-widest text-sky-300/60">
            CLICK GRID TO EMIT WAVE +
          </span>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Bio */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Refined Status Pill */}
              <div
                className={`inline-flex items-center gap-2 border px-3 py-1 rounded-full text-xs font-mono font-medium mb-6 shadow-sm ${
                  isBlueprint
                    ? 'bg-[#0F2544]/85 border-sky-300/30 text-sky-200'
                    : 'bg-zinc-100/80 border-zinc-200/90 text-zinc-800'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full animate-pulse ${
                    isBlueprint ? 'bg-sky-400' : 'bg-emerald-500'
                  }`}
                />
                <span>BACKEND &amp; SYSTEMS ENGINEER</span>
              </div>

              {/* Bold Display Headline */}
              <h1
                className={`text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95] mb-6 font-display ${
                  isBlueprint ? 'text-[#F0F6FC]' : 'text-zinc-950'
                }`}
              >
                AYUSH DEORE.
              </h1>

              {/* Bio: The First-Principles Angle */}
              <p
                className={`text-lg sm:text-xl max-w-xl mb-9 leading-relaxed font-sans ${
                  isBlueprint ? 'text-sky-100/80' : 'text-zinc-600'
                }`}
              >
                Software engineer driven by strong systems fundamentals and practical problem-solving. Exploring the intersection of scalable backend engineering, distributed data, and modern AI.
              </p>

              {/* Action Buttons: Unified Sans-Serif CTAs with Smooth Anchor Scroll */}
              <div className="flex flex-wrap items-center gap-4 font-sans">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    const el = document.getElementById('projects')
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className={`inline-flex items-center justify-center gap-2 font-medium px-6 py-3.5 rounded-lg transition-all text-sm shadow-sm hover:shadow cursor-pointer ${
                    isBlueprint
                      ? 'bg-sky-400 text-[#0A192F] hover:bg-sky-300 font-semibold'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800'
                  }`}
                >
                  <span>View Projects</span>
                  <ArrowDown className={`w-4 h-4 ${isBlueprint ? 'text-[#0A192F]' : 'text-zinc-400'}`} />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 font-medium px-6 py-3.5 rounded-lg border transition-all text-sm shadow-sm hover:shadow group cursor-pointer ${
                    isBlueprint
                      ? 'bg-[#0F2544]/80 text-[#F0F6FC] border-sky-300/30 hover:bg-[#133059] hover:border-sky-300/50'
                      : 'bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300'
                  }`}
                >
                  <FileText
                    className={`w-4 h-4 transition-colors ${
                      isBlueprint
                        ? 'text-sky-300 group-hover:text-white'
                        : 'text-zinc-500 group-hover:text-zinc-900'
                    }`}
                  />
                  <span>View Resume</span>
                  <ArrowUpRight
                    className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${
                      isBlueprint
                        ? 'text-sky-300 group-hover:text-white'
                        : 'text-zinc-400 group-hover:text-zinc-900'
                    }`}
                  />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Lottie Mascot floating over Ripple Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`w-full flex items-center justify-center rounded-3xl ${
                isBlueprint ? 'bg-sky-400/5 border border-sky-300/15 p-2' : ''
              }`}
            >
              <LottieMascot />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
