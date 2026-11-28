import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isBlueprint } = useTheme()

  return (
    <footer
      className={`border-t py-8 text-xs font-sans transition-colors duration-300 ${
        isBlueprint
          ? 'bg-[#0A192F]/90 border-sky-300/20 text-sky-200/75'
          : 'bg-white border-zinc-200/80 text-zinc-500'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          © 2026 Ayush Deore <span className={`mx-2 ${isBlueprint ? 'text-sky-300/30' : 'text-zinc-300'}`}>•</span> Built with React &amp; Tailwind CSS
        </div>

        <div
          className={`flex items-center gap-4 font-medium ${
            isBlueprint ? 'text-sky-100' : 'text-zinc-600'
          }`}
        >
          <a
            href="https://github.com/ayushcodes27"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              isBlueprint ? 'hover:text-white' : 'hover:text-zinc-950'
            }`}
          >
            GitHub
          </a>
          <span className={isBlueprint ? 'text-sky-300/30' : 'text-zinc-300'}>•</span>
          <a
            href="https://www.linkedin.com/in/ayushdeore23"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              isBlueprint ? 'hover:text-white' : 'hover:text-zinc-950'
            }`}
          >
            LinkedIn
          </a>
          <span className={isBlueprint ? 'text-sky-300/30' : 'text-zinc-300'}>•</span>
          <a
            href="mailto:deoreayush555@gmail.com"
            className={`transition-colors ${
              isBlueprint ? 'hover:text-white' : 'hover:text-zinc-950'
            }`}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
