import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { AccentTheme, CaseStudyResult } from '../../data/projects'

interface ParsedMetric {
  prefix: string
  target: number
  decimals: number
  hasComma: boolean
  suffix: string
}

function parseMetricValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9]*)([0-9][0-9,.]*)(.*)$/)
  if (!match) return null

  const prefix = match[1] || ''
  const numStr = match[2]
  const suffix = match[3] || ''
  const hasComma = numStr.includes(',')
  const cleanNumStr = numStr.replace(/,/g, '')
  const decimalPart = cleanNumStr.split('.')[1]
  const decimals = decimalPart ? decimalPart.length : 0
  const target = parseFloat(cleanNumStr)

  if (Number.isNaN(target)) return null
  return { prefix, target, decimals, hasComma, suffix }
}

function formatAnimatedNumber(val: number, parsed: ParsedMetric): string {
  const fixed = val.toFixed(parsed.decimals)
  if (!parsed.hasComma) return `${parsed.prefix}${fixed}${parsed.suffix}`
  const [intPart, decPart] = fixed.split('.')
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${parsed.prefix}${decPart ? `${withCommas}.${decPart}` : withCommas}${parsed.suffix}`
}

function AnimatedNumber({
  rawValue,
  inView,
}: {
  rawValue: string
  inView: boolean
}) {
  const parsed = parseMetricValue(rawValue)
  const [display, setDisplay] = useState(rawValue)

  useEffect(() => {
    if (!parsed || !inView) return

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || parsed.target === 0) {
      setDisplay(rawValue)
      return
    }

    const duration = 900
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = parsed.target * eased

      if (progress < 1) {
        setDisplay(formatAnimatedNumber(current, parsed))
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplay(rawValue)
      }
    }

    setDisplay(formatAnimatedNumber(0, parsed))
    rafId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafId)
  }, [rawValue, inView])

  return <span>{display}</span>
}

function SparklineSVG({
  points = [20, 35, 45, 58, 70, 82, 92, 98],
  accentHex,
  inView,
  uniqueId,
}: {
  points?: number[]
  accentHex: string
  inView: boolean
  uniqueId: string
}) {
  const width = 88
  const height = 22
  const maxVal = Math.max(...points, 100)
  const minVal = Math.min(...points, 0)
  const range = Math.max(maxVal - minVal, 1)

  const coords = points.map((p, idx) => {
    const x = (idx / Math.max(points.length - 1, 1)) * width
    const y = height - 3 - ((p - minVal) / range) * (height - 6)
    return { x, y }
  })

  const pathD = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ')

  const areaD = `${pathD} L ${width} ${height} L 0 ${height} Z`
  const last = coords[coords.length - 1]

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-6 overflow-visible mt-1.5"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`spark-${uniqueId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.24" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d={areaD}
        fill={`url(#spark-${uniqueId})`}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />

      <motion.path
        d={pathD}
        fill="none"
        stroke={accentHex}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />

      {last && (
        <motion.circle
          cx={last.x}
          cy={last.y}
          r="2.2"
          fill={accentHex}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.85 }}
        />
      )}
    </svg>
  )
}

export default function MetricCounterCard({
  metrics,
  tags,
  accent,
  isBlueprint,
  projectSlug,
}: {
  metrics: CaseStudyResult[]
  tags: string[]
  accent: AccentTheme
  isBlueprint: boolean
  projectSlug: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <div
      ref={ref}
      className={`rounded-2xl p-5 sm:p-6 space-y-4 border transition-colors ${
        isBlueprint
          ? 'bg-[#0F2544]/85 border-sky-300/20 text-[#F0F6FC]'
          : 'bg-neutral-50/85 border-neutral-200/80 text-neutral-900'
      }`}
    >
      {/* Standout Animated Metrics + Sparklines */}
      <div
        className={`grid grid-cols-3 gap-3 pb-4 border-b ${
          isBlueprint ? 'border-sky-300/20' : 'border-neutral-200/70'
        }`}
      >
        {metrics.map((metric, idx) => (
          <div key={idx} className="space-y-0.5 min-w-0">
            <div
              className={`text-xl sm:text-2xl font-bold font-sans tracking-tight ${
                isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-950'
              }`}
            >
              <AnimatedNumber rawValue={metric.value} inView={inView} />
            </div>
            <div
              className={`text-[11px] font-semibold font-sans leading-tight ${
                isBlueprint ? 'text-sky-100' : 'text-neutral-800'
              }`}
            >
              {metric.label}
            </div>
            {metric.detail && (
              <div
                className={`text-[10px] font-sans leading-tight ${
                  isBlueprint ? 'text-sky-300/80' : 'text-neutral-500'
                }`}
              >
                {metric.detail}
              </div>
            )}

            <SparklineSVG
              points={metric.sparkline}
              accentHex={accent.hex}
              inView={inView}
              uniqueId={`${projectSlug}-${idx}`}
            />
          </div>
        ))}
      </div>

      {/* Integrated Tech Stack */}
      <div>
        <span
          className={`text-[10px] font-semibold uppercase tracking-wider font-sans block mb-2 ${
            isBlueprint ? 'text-sky-300/70 font-mono' : 'text-neutral-400'
          }`}
        >
          Technologies
        </span>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tech) => (
            <span
              key={tech}
              className={`px-2.5 py-1 rounded-full text-xs font-medium font-sans shadow-sm border transition-colors ${
                isBlueprint
                  ? 'bg-[#0A192F]/90 border-sky-300/25 text-sky-100'
                  : 'bg-white border-neutral-200/80 text-neutral-800'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
