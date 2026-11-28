import { useEffect, useState } from 'react'
import { AccentTheme } from '../../data/projects'

const SECTIONS = [
  { id: 'subpage-hero', label: 'Overview' },
  { id: 'subpage-problem', label: 'Problem & Fix' },
  { id: 'subpage-architecture', label: 'Architecture' },
  { id: 'subpage-takeaways', label: 'Takeaways' },
]

export default function SectionMiniMap({
  accent,
  isBlueprint,
}: {
  accent: AccentTheme
  isBlueprint: boolean
}) {
  const [activeId, setActiveId] = useState('subpage-hero')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 240
      let current = SECTIONS[0].id
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id)
        if (el && scrollY >= el.offsetTop) {
          current = sec.id
        }
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      aria-label="Case study sections"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5 focus:outline-none"
          >
            <span
              className={`text-[11px] font-sans font-medium transition-all duration-200 ${
                isActive
                  ? isBlueprint
                    ? 'opacity-100 text-sky-100 translate-x-0'
                    : 'opacity-100 text-neutral-900 translate-x-0'
                  : isBlueprint
                  ? 'opacity-0 group-hover:opacity-100 text-sky-300 translate-x-1 group-hover:translate-x-0'
                  : 'opacity-0 group-hover:opacity-100 text-neutral-500 translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>

            <span
              className="rounded-full transition-all duration-200 border"
              style={{
                width: isActive ? '10px' : '7px',
                height: isActive ? '10px' : '7px',
                backgroundColor: isActive
                  ? accent.hex
                  : isBlueprint
                  ? 'rgba(147, 197, 253, 0.25)'
                  : '#D4D4D8',
                borderColor: isActive ? accent.hex : 'transparent',
                boxShadow: isActive ? `0 0 0 4px ${accent.hexLight}` : 'none',
              }}
            />
          </button>
        )
      })}
    </nav>
  )
}
