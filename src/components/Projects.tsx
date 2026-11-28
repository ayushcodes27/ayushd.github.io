import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from './Link'
import { ACCENT_THEMES, AccentKey } from '../data/projects'
import { useTheme } from '../context/ThemeContext'

const PROJECTS: {
  id: string
  slug: string
  title: string
  category: string
  tag: string
  metric: string
  accent: AccentKey
  description: string
  stack: string[]
  demoUrl: string
  sourceUrl: string
}[] = [
  {
    id: "01",
    slug: "ledgerflow",
    title: "LedgerFlow",
    category: "Distributed Systems",
    tag: "FINTECH / BACKEND",
    metric: "3,800 Tx/s",
    accent: "emerald",
    description:
      "Event-driven financial ledger engine with zero double-spending and automated Saga compensations.",
    stack: ["Java 21", "Spring Boot", "Kafka", "Redis"],
    demoUrl: "https://github.com/ayushcodes27/ledger-flow#benchmarks-and-load-testing",
    sourceUrl: "https://github.com/ayushcodes27/ledger-flow",
  },
  {
    id: "02",
    slug: "docagent",
    title: "DocAgent",
    category: "AI",
    tag: "AGENTIC AI",
    metric: "99.2% Accuracy",
    accent: "violet",
    description:
      "Autonomous multi-agent invoice processing pipeline with dual-reader verification and deterministic math guards.",
    stack: ["Python", "LangGraph", "FastAPI", "Gemini"],
    demoUrl: "https://github.com/ayushcodes27/doc-agent#demo",
    sourceUrl: "https://github.com/ayushcodes27/doc-agent",
  },
  {
    id: "03",
    slug: "clinicflow",
    title: "ClinicFlow",
    category: "Full Stack",
    tag: "FULL STACK",
    metric: "< 45ms Latency",
    accent: "sky",
    description:
      "Real-time clinic queue orchestration with STOMP WebSockets and optimistic concurrency control.",
    stack: ["Spring Boot", "WebSocket", "React", "Postgres"],
    demoUrl: "https://clinicflow-live.vercel.app",
    sourceUrl: "https://github.com/ayushcodes27/clinic-flow",
  },
  {
    id: "04",
    slug: "sage",
    title: "SAGE",
    category: "Distributed Systems",
    tag: "DISTRIBUTED SYSTEMS",
    metric: "p99 < 0.45ms",
    accent: "amber",
    description:
      "High-throughput reverse proxy mitigating bot attacks via Project Loom virtual threads and ML analysis.",
    stack: ["Java 21", "Kafka", "Redis", "XGBoost"],
    demoUrl: "https://github.com/ayushcodes27/sage-engine#load-test-demo",
    sourceUrl: "https://github.com/ayushcodes27/sage-engine",
  },
  {
    id: "05",
    slug: "aviate",
    title: "Aviate",
    category: "Data",
    tag: "DATA ENGINEERING",
    metric: "6.4M Records",
    accent: "indigo",
    description:
      "OLAP data pipeline processing 6.4M flight records for sub-second analytical querying.",
    stack: ["DuckDB", "dbt Core", "Airflow", "Supabase"],
    demoUrl: "https://github.com/ayushcodes27/aviate#benchmarks",
    sourceUrl: "https://github.com/ayushcodes27/aviate",
  },
]

const FILTERS = ["All", "Distributed Systems", "AI", "Data", "Full Stack"]

const TECH_STACK = [
  {
    num: "01",
    domain: "Languages",
    skills: ["Java 21", "Python", "TypeScript", "SQL"],
  },
  {
    num: "02",
    domain: "Backend & Systems",
    skills: ["Spring Boot", "FastAPI", "Kafka", "Redis", "WebSockets"],
  },
  {
    num: "03",
    domain: "Data & AI",
    skills: ["PostgreSQL", "LangGraph", "XGBoost", "Gemini API"],
  },
  {
    num: "04",
    domain: "Infrastructure",
    skills: ["Docker", "Linux", "Git", "CI/CD"],
  },
]

export default function Projects() {
  const { isBlueprint } = useTheme()
  const [activeFilter, setActiveFilter] = useState("All")
  const [activeId, setActiveId] = useState<string | null>(null)

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => {
          if (activeFilter === "Data") return p.category === "Data" || p.tag.includes("DATA")
          return p.category === activeFilter
        })

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-20">
      {/* Header + Minimalist Tabs */}
      <div
        className={`flex flex-col justify-between gap-6 border-b pb-6 md:flex-row md:items-end ${
          isBlueprint ? 'border-sky-300/20' : 'border-neutral-200'
        }`}
      >
        <div>
          <p
            className={`font-mono text-xs uppercase tracking-widest flex items-center gap-1.5 font-medium ${
              isBlueprint ? 'text-sky-300' : 'text-emerald-600'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isBlueprint ? 'bg-sky-400' : 'bg-emerald-500'
              }`}
            />
            Selected Work
          </p>
          <h2
            className={`mt-2 text-3xl sm:text-4xl font-bold tracking-tight font-display ${
              isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
            }`}
          >
            Featured Systems
          </h2>
        </div>

        <div className="flex flex-wrap gap-6 items-center">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative pb-1 font-sans text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? isBlueprint
                      ? "font-semibold text-white"
                      : "font-semibold text-neutral-900"
                    : isBlueprint
                    ? "text-sky-200/70 hover:text-white font-medium"
                    : "text-neutral-500 hover:text-neutral-900 font-medium"
                }`}
              >
                <span>{filter}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeEditorialFilterUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute -bottom-[25px] left-0 right-0 h-[2px] ${
                      isBlueprint ? 'bg-sky-400' : 'bg-neutral-900'
                    }`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Editorial Rows */}
      <div
        className={`divide-y border-b ${
          isBlueprint ? 'divide-sky-300/15 border-sky-300/20' : 'divide-neutral-200 border-neutral-200'
        }`}
      >
        {filtered.map((project) => {
          const isOpen = activeId === project.id
          const accent = ACCENT_THEMES[project.accent]

          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              onMouseEnter={() => setActiveId(project.id)}
              onMouseLeave={() => setActiveId(null)}
              className={`group block cursor-pointer px-4 py-7 transition-colors duration-200 ${
                isBlueprint ? 'hover:bg-[#0F2544]/65' : 'hover:bg-neutral-50/80'
              }`}
            >
              {/* Top Always-Visible Row */}
              <div className="grid grid-cols-12 items-center gap-4">
                <span
                  className={`col-span-2 font-mono text-sm md:col-span-1 ${
                    isBlueprint ? 'text-sky-300/70' : 'text-neutral-400'
                  }`}
                >
                  {project.id}
                </span>

                <motion.h3
                  layoutId={`project-title-${project.slug}`}
                  transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                  className={`col-span-10 text-2xl font-bold tracking-tight transition-colors md:col-span-5 font-display ${
                    isBlueprint
                      ? 'text-[#F0F6FC] group-hover:text-white'
                      : 'text-neutral-900 group-hover:text-black'
                  }`}
                >
                  {project.title}
                </motion.h3>

                <span
                  className={`hidden font-mono text-xs tracking-wider md:col-span-3 md:block ${
                    isBlueprint ? 'text-sky-200/75' : 'text-neutral-500'
                  }`}
                >
                  {project.tag}
                </span>

                <div className="col-span-12 flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
                  <span
                    className="rounded-full border px-3 py-1 font-mono text-xs font-medium inline-flex items-center gap-1.5"
                    style={{
                      backgroundColor: isBlueprint ? 'rgba(15, 37, 68, 0.85)' : accent.hexLight,
                      borderColor: accent.hexBorder,
                      color: isBlueprint ? '#F0F6FC' : accent.hex,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: accent.hex }}
                    />
                    <span>{project.metric}</span>
                  </span>
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isBlueprint
                        ? 'border-sky-300/30 text-sky-200 group-hover:border-sky-400 group-hover:bg-sky-400 group-hover:text-[#0A192F]'
                        : 'border-neutral-200 text-neutral-500 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-sm leading-none">↗</span>
                  </div>
                </div>
              </div>

              {/* Smooth Hover-Expanded Drawer on Desktop, Visible by Default on Mobile */}
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen
                    ? "mt-4 grid-rows-[1fr] opacity-100"
                    : "max-md:mt-3 max-md:grid-rows-[1fr] max-md:opacity-100 md:grid-rows-[0fr] md:opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-12 gap-4 pt-1">
                    <div className="col-span-12 md:col-span-7 md:col-start-2">
                      <p
                        className={`text-sm leading-relaxed font-sans ${
                          isBlueprint ? 'text-sky-100/85' : 'text-neutral-600'
                        }`}
                      >
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded border px-2.5 py-0.5 font-mono text-[11px] ${
                              isBlueprint
                                ? 'border-sky-300/25 bg-[#0A192F]/80 text-sky-100'
                                : 'border-neutral-200 bg-white text-neutral-600'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-12 flex items-center gap-4 font-mono text-xs md:col-span-4 md:justify-end">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-all shadow-sm ${
                          isBlueprint
                            ? 'bg-sky-400 text-[#0A192F] font-semibold group-hover:bg-sky-300'
                            : 'bg-neutral-900 text-white group-hover:bg-neutral-800'
                        }`}
                      >
                        <span>Case Study</span>
                        <span>→</span>
                      </span>
                      {project.demoUrl && project.demoUrl !== "#" && (
                        <button
                          type="button"
                          className={`font-medium font-sans text-xs cursor-pointer py-1 ${
                            isBlueprint
                              ? 'text-sky-300 hover:text-white'
                              : 'text-emerald-700 hover:text-emerald-900'
                          }`}
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            window.open(project.demoUrl, '_blank', 'noopener,noreferrer')
                          }}
                        >
                          Demo ↗
                        </button>
                      )}
                      <button
                        type="button"
                        className={`font-sans text-xs cursor-pointer py-1 ${
                          isBlueprint
                            ? 'text-sky-200/75 hover:text-white'
                            : 'text-neutral-500 hover:text-neutral-900'
                        }`}
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          window.open(project.sourceUrl, '_blank', 'noopener,noreferrer')
                        }}
                      >
                        Source ↗
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Minimalist Technical Stack Index */}
      <div
        className={`mt-24 pt-14 border-t ${
          isBlueprint ? 'border-sky-300/20' : 'border-neutral-200'
        }`}
      >
        <div className="mb-8">
          <p
            className={`font-mono text-xs uppercase tracking-widest flex items-center gap-1.5 font-medium ${
              isBlueprint ? 'text-sky-300' : 'text-emerald-600'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isBlueprint ? 'bg-sky-400' : 'bg-emerald-500'
              }`}
            />
            Core Capabilities
          </p>
          <h2
            className={`mt-2 text-2xl sm:text-3xl font-bold tracking-tight font-display ${
              isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
            }`}
          >
            Technical Stack Index
          </h2>
        </div>

        {/* 4-Row Hairline Table */}
        <div
          className={`divide-y border-y ${
            isBlueprint ? 'divide-sky-300/15 border-sky-300/20' : 'divide-neutral-200 border-neutral-200'
          }`}
        >
          {TECH_STACK.map((row) => (
            <div
              key={row.num}
              className={`grid grid-cols-12 items-baseline py-4 px-3 sm:px-4 transition-colors group ${
                isBlueprint ? 'hover:bg-[#0F2544]/60' : 'hover:bg-neutral-50/70'
              }`}
            >
              <span
                className={`col-span-2 sm:col-span-1 font-mono text-xs transition-colors ${
                  isBlueprint
                    ? 'text-sky-300/60 group-hover:text-sky-200'
                    : 'text-neutral-400 group-hover:text-neutral-900'
                }`}
              >
                {row.num}
              </span>
              <span
                className={`col-span-10 sm:col-span-4 font-sans text-xs font-semibold uppercase tracking-wider ${
                  isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
                }`}
              >
                {row.domain}
              </span>
              <div
                className={`col-span-12 sm:col-span-7 mt-2 sm:mt-0 font-sans text-xs flex flex-wrap gap-x-2.5 gap-y-1 ${
                  isBlueprint ? 'text-sky-100/80' : 'text-neutral-600'
                }`}
              >
                {row.skills.map((skill, idx) => (
                  <span key={skill} className="flex items-center gap-2">
                    <span
                      className={`transition-colors font-medium ${
                        isBlueprint ? 'hover:text-white' : 'hover:text-neutral-950'
                      }`}
                    >
                      {skill}
                    </span>
                    {idx < row.skills.length - 1 && (
                      <span className={isBlueprint ? 'text-sky-300/30' : 'text-neutral-300'}>/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
