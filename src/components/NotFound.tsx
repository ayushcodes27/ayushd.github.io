import Link from './Link'
import { ArrowLeft, Compass } from 'lucide-react'
import { projects } from '../data/projects'
import { useTheme } from '../context/ThemeContext'

export default function NotFound({ onBackHome }: { onBackHome?: () => void }) {
  const { isBlueprint } = useTheme()

  return (
    <div
      className={`min-h-screen flex flex-col justify-between p-6 sm:p-12 font-sans transition-colors ${
        isBlueprint
          ? 'bg-transparent text-[#F0F6FC] selection:bg-sky-400 selection:text-[#0A192F]'
          : 'bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between max-w-4xl mx-auto w-full">
        <Link
          href="/"
          onClick={onBackHome}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div
            className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center ${
              isBlueprint ? 'bg-sky-400 text-[#0A192F]' : 'bg-neutral-950 text-white'
            }`}
          >
            AD
          </div>
          <span className={`font-semibold text-sm tracking-tight ${isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'}`}>
            ayushd.me
          </span>
        </Link>

        <span className={`text-xs font-mono ${isBlueprint ? 'text-sky-300/70' : 'text-neutral-400'}`}>
          ERR_404_ROUTE_UNDEFINED
        </span>
      </div>

      {/* Center 404 Content */}
      <main className="max-w-xl mx-auto text-center space-y-6 my-auto py-16">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium ${
            isBlueprint
              ? 'bg-[#0F2544] border border-sky-300/25 text-sky-200'
              : 'bg-neutral-100 text-neutral-600'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>404 NOT FOUND</span>
        </div>

        <h1
          className={`text-5xl sm:text-6xl font-bold tracking-tight font-display ${
            isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-950'
          }`}
        >
          Route Not Found
        </h1>

        <p
          className={`text-base sm:text-lg font-sans leading-relaxed ${
            isBlueprint ? 'text-sky-100/80' : 'text-neutral-600'
          }`}
        >
          The requested system pathway does not exist, was moved, or never initialized.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            onClick={onBackHome}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm ${
              isBlueprint
                ? 'bg-sky-400 text-[#0A192F] hover:bg-sky-300 font-semibold'
                : 'bg-neutral-950 text-white hover:bg-neutral-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/#projects"
            onClick={onBackHome}
            className={`inline-flex items-center gap-2 border px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm ${
              isBlueprint
                ? 'bg-[#0F2544]/85 text-[#F0F6FC] border-sky-300/30 hover:bg-[#133059]'
                : 'bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            <Compass className={`w-4 h-4 ${isBlueprint ? 'text-sky-300' : 'text-neutral-400'}`} />
            <span>Explore Projects</span>
          </Link>
        </div>

        {/* Quick Project Shortcuts */}
        <div
          className={`pt-8 border-t text-left ${
            isBlueprint ? 'border-sky-300/20' : 'border-neutral-100'
          }`}
        >
          <span
            className={`text-xs font-semibold uppercase tracking-wider block mb-3 text-center ${
              isBlueprint ? 'text-sky-300/75' : 'text-neutral-400'
            }`}
          >
            Or jump directly to a system
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className={`p-2.5 rounded-lg border transition-all text-xs font-medium block truncate ${
                  isBlueprint
                    ? 'border-sky-300/20 bg-[#0F2544]/75 hover:border-sky-400 text-sky-100'
                    : 'border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 text-neutral-800'
                }`}
              >
                <div className={`font-semibold truncate ${isBlueprint ? 'text-white' : 'text-neutral-950'}`}>
                  {p.title}
                </div>
                <div className={`text-[10px] truncate ${isBlueprint ? 'text-sky-300/75' : 'text-neutral-400'}`}>
                  {p.keyMetric}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`max-w-4xl mx-auto w-full text-center text-xs ${isBlueprint ? 'text-sky-300/60' : 'text-neutral-400'}`}>
        ayushd.me • Backend &amp; Systems Engineer
      </footer>
    </div>
  )
}
