import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Search, Menu, X, FileText, Compass, Sun } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { isBlueprint, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState<string>('hero')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'contact']
      const scrollY = window.scrollY + 180

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleOpenPalette = () => {
    setMobileMenuOpen(false)
    window.dispatchEvent(new CustomEvent('open-command-palette'))
  }

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 z-40 w-[92%] max-w-6xl -translate-x-1/2 rounded-full border px-4 sm:px-6 py-2.5 backdrop-blur-md shadow-sm transition-all flex items-center justify-between font-sans ${
          isBlueprint
            ? 'border-sky-300/25 bg-[#0F2544]/85 text-[#F0F6FC]'
            : 'border-neutral-200/80 bg-white/85 text-zinc-900'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={() => {
            setActiveSection('hero')
            setMobileMenuOpen(false)
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full font-sans font-bold text-xs flex items-center justify-center shadow-sm transition-colors ${
              isBlueprint
                ? 'bg-sky-400 text-[#0A192F] group-hover:bg-sky-300'
                : 'bg-zinc-900 text-white group-hover:bg-zinc-700'
            }`}
          >
            AD
          </div>
          <span
            className={`font-sans font-semibold text-sm sm:text-base tracking-tight ${
              isBlueprint ? 'text-[#F0F6FC]' : 'text-zinc-900'
            }`}
          >
            ayushd.me
          </span>
        </a>

        {/* Desktop: Navigation Links with Spring layoutId Active Indicator */}
        <nav className="hidden md:flex items-center gap-1 sm:gap-2">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors rounded-full font-sans ${
                  isActive
                    ? isBlueprint
                      ? 'text-white font-semibold'
                      : 'text-zinc-950 font-semibold'
                    : isBlueprint
                    ? 'text-sky-200/75 hover:text-white'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                <span>{item.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavDot"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                      isBlueprint ? 'bg-sky-400' : 'bg-zinc-900'
                    }`}
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right Status, Actions & Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick Command Palette Launcher */}
          <button
            type="button"
            onClick={handleOpenPalette}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs border rounded-full transition-colors cursor-pointer font-sans ${
              isBlueprint
                ? 'text-sky-200 hover:text-white bg-[#0A192F]/80 hover:bg-sky-400/15 border-sky-300/25'
                : 'text-neutral-500 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200/70 border-neutral-200/80'
            }`}
            title="Search projects & actions (⌘K)"
          >
            <Search className={`w-3 h-3 ${isBlueprint ? 'text-sky-300' : 'text-neutral-400'}`} />
            <span className="text-[11px] font-medium hidden xs:inline">Search</span>
            <kbd
              className={`font-mono text-[10px] border px-1 rounded shadow-sm ${
                isBlueprint
                  ? 'text-sky-200 bg-[#0F2544] border-sky-300/30'
                  : 'text-neutral-400 bg-white border-neutral-200'
              }`}
            >
              ⌘K
            </kbd>
          </button>

          {/* Blueprint Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isBlueprint ? 'Switch to Light Editorial theme' : 'Switch to Blueprint engineering theme'}
            title={isBlueprint ? 'Light Editorial Theme' : 'Dark Blueprint Theme'}
            className={`p-1.5 sm:px-2.5 sm:py-1 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
              isBlueprint
                ? 'bg-sky-400/15 border-sky-300/40 text-sky-200 hover:bg-sky-400/25 hover:text-white'
                : 'bg-neutral-100 border-neutral-200/80 text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-950'
            }`}
          >
            {isBlueprint ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-wider">Light</span>
              </>
            ) : (
              <>
                <Compass className="w-3.5 h-3.5 text-neutral-500" />
                <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-wider">Blueprint</span>
              </>
            )}
          </button>

          {/* GitHub Discreet Link (Desktop) */}
          <a
            href="https://github.com/ayushcodes27"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-1.5 rounded-full transition-colors hidden sm:inline-flex ${
              isBlueprint
                ? 'text-sky-200/80 hover:text-white hover:bg-sky-400/15'
                : 'text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100'
            }`}
            aria-label="GitHub Profile"
            title="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          {/* LinkedIn Discreet Link (Desktop) */}
          <a
            href="https://www.linkedin.com/in/ayushdeore23"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-1.5 rounded-full transition-colors hidden sm:inline-flex ${
              isBlueprint
                ? 'text-sky-200/80 hover:text-white hover:bg-sky-400/15'
                : 'text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100'
            }`}
            aria-label="LinkedIn Profile"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          {/* Get In Touch CTA */}
          <a
            href="#contact"
            onClick={() => setActiveSection('contact')}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium font-sans transition-all shadow-sm ${
              isBlueprint
                ? 'bg-sky-400 text-[#0A192F] hover:bg-sky-300 font-semibold'
                : 'bg-zinc-900 text-white hover:bg-zinc-800'
            }`}
          >
            <span>Contact</span>
            <ArrowUpRight className={`w-3 h-3 ${isBlueprint ? 'text-[#0A192F]' : 'text-zinc-400'}`} />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden p-1.5 rounded-full transition-colors cursor-pointer ${
              isBlueprint
                ? 'text-sky-200 hover:text-white hover:bg-sky-400/15'
                : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
            }`}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className={`fixed top-20 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-sm rounded-2xl border p-4 shadow-xl backdrop-blur-xl md:hidden font-sans space-y-3 ${
              isBlueprint
                ? 'border-sky-300/25 bg-[#0F2544]/95 text-[#F0F6FC]'
                : 'border-neutral-200/90 bg-white/95 text-neutral-900'
            }`}
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? isBlueprint
                        ? 'bg-sky-400/15 text-white font-semibold'
                        : 'bg-neutral-100 text-neutral-950 font-semibold'
                      : isBlueprint
                      ? 'text-sky-200 hover:bg-sky-400/10 hover:text-white'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium flex items-center justify-between ${
                  isBlueprint
                    ? 'text-sky-200 hover:bg-sky-400/10 hover:text-white'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 opacity-70" />
                  <span>Resume</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>

            <div
              className={`pt-2 border-t flex items-center justify-between px-2 text-xs ${
                isBlueprint ? 'border-sky-300/20 text-sky-200' : 'border-neutral-100 text-neutral-500'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  toggleTheme()
                  setMobileMenuOpen(false)
                }}
                className="flex items-center gap-1.5 font-medium cursor-pointer"
              >
                {isBlueprint ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Compass className="w-3.5 h-3.5" />}
                <span>{isBlueprint ? 'Light Editorial Mode' : 'Blueprint Mode'}</span>
              </button>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/ayushcodes27"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ayushdeore23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
