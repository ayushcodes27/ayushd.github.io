import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { AccentTheme, ProjectItem, ReadingMode } from '../../data/projects'

interface StepBoxData {
  stepNum: string
  title: string
  sub: string
}

interface ScenarioPair {
  before: [StepBoxData, StepBoxData, StepBoxData, StepBoxData]
  after: [StepBoxData, StepBoxData, StepBoxData, StepBoxData]
}

function getScenario(
  diagramType: ProjectItem['diagramType'],
  readingMode: ReadingMode
): ScenarioPair {
  const ov = readingMode === 'overview'

  switch (diagramType) {
    case 'ledgerflow':
      return {
        before: [
          { stepNum: '1. START', title: 'User Taps Pay 2×', sub: ov ? 'Double request sent' : 'Duplicate POST /tx' },
          { stepNum: '2. TRIGGER', title: 'Both Hit DB Row', sub: ov ? 'No gate stops them' : 'SELECT FOR UPDATE' },
          { stepNum: '3. BREAKS', title: 'DB Rows Deadlock', sub: ov ? 'System stalls here' : 'Pool stalls > 1.2k' },
          { stepNum: '4. RESULT', title: 'Double-Charged', sub: ov ? 'Or funds lost mid-way' : 'Dual-write split err' },
        ],
        after: [
          { stepNum: '1. START', title: 'User Taps Pay 2×', sub: ov ? 'Duplicate request sent' : 'Concurrent UUID key' },
          { stepNum: '2. GUARDED', title: 'Redis Blocks Dup', sub: ov ? 'Extra tap stopped fast' : '0.8ms Mutex + Nonce' },
          { stepNum: '3. SAFE SAVE', title: 'Outbox + Kafka', sub: ov ? 'Saved with receipt' : 'Atomic WAL → Saga' },
          { stepNum: '4. OUTCOME', title: 'Paid Once Safely', sub: ov ? 'Zero double charges' : '3,800 Tx/s • 0 Dupes' },
        ],
      }

    case 'docagent':
      return {
        before: [
          { stepNum: '1. START', title: 'Messy PDF Bill', sub: ov ? 'Multi-tax receipt' : 'Skewed scan upload' },
          { stepNum: '2. TRIGGER', title: 'Basic OCR Reads', sub: ov ? 'Misreads table row' : 'Regex / Single LLM' },
          { stepNum: '3. BREAKS', title: 'Math Error Missed', sub: ov ? 'Tax + total mismatch' : '7.8% total drift' },
          { stepNum: '4. RESULT', title: 'Wrong Payout Made', sub: ov ? 'Bad payment sent out' : 'Unflagged bad invoice' },
        ],
        after: [
          { stepNum: '1. START', title: 'Messy PDF Bill', sub: ov ? 'Uploaded once ($0 dup)' : 'SHA-256 pre-LLM gate' },
          { stepNum: '2. VERIFIED', title: '2 AI Readers Check', sub: ov ? 'Cross-check numbers' : 'Gemini + GPT-4o' },
          { stepNum: '3. GUARDED', title: '9 Rules + Forensics', sub: ov ? 'Math & fraud verified' : 'Z-score + retry loop' },
          { stepNum: '4. OUTCOME', title: 'Exact Total Paid', sub: ov ? 'Tamper-proof audit' : '99.2% • 0 Math Drift' },
        ],
      }

    case 'clinicflow':
      return {
        before: [
          { stepNum: '1. START', title: '2 Staff Book 10 AM', sub: ov ? 'Simultaneous clicks' : 'Concurrent slot edit' },
          { stepNum: '2. TRIGGER', title: 'Polling Lags 1.4s', sub: ov ? 'Slow page refreshes' : 'HTTP poll every 2s' },
          { stepNum: '3. BREAKS', title: 'Stale Overwrite', sub: ov ? 'Second overwrites first' : '48% CPU & race clash' },
          { stepNum: '4. RESULT', title: 'Double-Booked', sub: ov ? 'Crowded stale lobby' : 'Colliding lobby TV' },
        ],
        after: [
          { stepNum: '1. START', title: '2 Staff Book 10 AM', sub: ov ? 'Simultaneous clicks' : 'JWT + STOMP action' },
          { stepNum: '2. GUARDED', title: 'First Lock Wins', sub: ov ? 'Second gets instant notice' : 'Redis + @Version lock' },
          { stepNum: '3. LIVE SYNC', title: 'Instant Broadcast', sub: ov ? 'No refresh needed' : 'STOMP + ShedLock' },
          { stepNum: '4. OUTCOME', title: 'All Sync in 34ms', sub: ov ? 'Zero double bookings' : '34ms UI • 0 Clashes' },
        ],
      }

    case 'sage':
      return {
        before: [
          { stepNum: '1. START', title: 'Shoppers + Bots', sub: ov ? 'Mixed store traffic' : '4.2k req/s ingress' },
          { stepNum: '2. TRIGGER', title: 'Heavy AI On Path', sub: ov ? 'Slow check on every user' : 'Inline ML inspection' },
          { stepNum: '3. BREAKS', title: '28.6ms Server Lag', sub: ov ? 'Checkout freezes up' : 'JVM GC pause spikes' },
          { stepNum: '4. RESULT', title: 'Shoppers Leave', sub: ov ? 'Annoying captchas' : '3.8% false blocks' },
        ],
        after: [
          { stepNum: '1. START', title: 'Shoppers + Bots', sub: ov ? 'Mixed store traffic' : '4.2k req/s → Loom' },
          { stepNum: '2. FAST LANE', title: 'Humans Breeze In', sub: ov ? 'No captchas or wait' : '0.42ms Redis fast-path' },
          { stepNum: '3. AI SHIELD', title: 'Quiet BG Bot Check', sub: ov ? 'Spotted off-screen' : 'Async XGBoost + 5m cache' },
          { stepNum: '4. OUTCOME', title: 'Bots Blocked Fast', sub: ov ? 'Store stays full speed' : '98.4% Acc • 0.42ms p99' },
        ],
      }

    case 'aviate':
      return {
        before: [
          { stepNum: '1. START', title: '6.4M Flight Rows', sub: ov ? 'Heavy raw spreadsheets' : 'BTS TranStats CSVs' },
          { stepNum: '2. TRIGGER', title: 'Spark Boots Cloud', sub: ov ? 'Heavy cluster needed' : 'Cluster loads 12GB RAM' },
          { stepNum: '3. BREAKS', title: 'Slow Scans & OOM', sub: ov ? 'Minutes wait to query' : '4.8s ad-hoc latency' },
          { stepNum: '4. RESULT', title: '$280/mo Cloud Bill', sub: ov ? 'Expensive to maintain' : 'Overkill cluster cost' },
        ],
        after: [
          { stepNum: '1. START', title: '6.4M Flight Rows', sub: ov ? 'Scheduled auto-run' : 'Airflow → BTS batch' },
          { stepNum: '2. CRUNCH', title: 'Local Fast Clean', sub: ov ? 'Done on one machine' : 'DuckDB in-proc 14.2s' },
          { stepNum: '3. VERIFY', title: '12 Quality Checks', sub: ov ? 'Trusted clean tables' : 'dbt 5 marts • 12 tests' },
          { stepNum: '4. OUTCOME', title: '0.18s UI at $0/mo', sub: ov ? 'Instant free reports' : 'Supabase + Next.js 15' },
        ],
      }
  }
}

export default function BeforeAfterSlider({
  project,
  accent,
  isBlueprint,
  readingMode,
}: {
  project: ProjectItem
  accent: AccentTheme
  isBlueprint: boolean
  readingMode: ReadingMode
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.4 })
  const draggingRef = useRef(false)

  const [hasInteracted, setHasInteracted] = useState(false)
  const [activePreset, setActivePreset] = useState<'before' | 'split' | 'after'>('split')
  const [sliderVal, setSliderVal] = useState(50)

  // Weighted spring-driven slider position (50 = symmetric center between Step 2 and Step 3)
  const rawPos = useMotionValue(50)
  const springPos = useSpring(rawPos, { stiffness: 190, damping: 24, mass: 0.9 })
  const clipStyle = useTransform(springPos, (v) => `inset(0 ${100 - v}% 0 0)`)
  const leftStyle = useTransform(springPos, (v) => `${v}%`)

  // Gentle choreographed intro nudge: reveals Before -> After -> Center Split once in view
  useEffect(() => {
    if (!inView || hasInteracted) return
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const t1 = setTimeout(() => {
      if (!draggingRef.current) rawPos.set(16)
    }, 320)
    const t2 = setTimeout(() => {
      if (!draggingRef.current) rawPos.set(84)
    }, 960)
    const t3 = setTimeout(() => {
      if (!draggingRef.current) rawPos.set(50)
    }, 1620)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [inView, hasInteracted, rawPos])

  const setSnap = (val: number, preset: 'before' | 'split' | 'after') => {
    setHasInteracted(true)
    setActivePreset(preset)
    setSliderVal(val)
    rawPos.set(val)
  }

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = Math.max(4, Math.min(96, Math.round(((clientX - rect.left) / rect.width) * 100)))
    rawPos.set(pct)
    setSliderVal(pct)
    setActivePreset(pct > 75 ? 'before' : pct < 25 ? 'after' : 'split')
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true
    setHasInteracted(true)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = () => {
    draggingRef.current = false
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setHasInteracted(true)
      const next = Math.max(4, sliderVal - 8)
      setSliderVal(next)
      rawPos.set(next)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setHasInteracted(true)
      const next = Math.min(96, sliderVal + 8)
      setSliderVal(next)
      rawPos.set(next)
    }
  }

  const isOverview = readingMode === 'overview'
  const meta = project.beforeAfter
  const beforeTitle = isOverview && meta.overviewBeforeTitle ? meta.overviewBeforeTitle : meta.beforeTitle
  const beforeBadge = isOverview && meta.overviewBeforeBadge ? meta.overviewBeforeBadge : meta.beforeBadge
  const afterTitle = isOverview && meta.overviewAfterTitle ? meta.overviewAfterTitle : meta.afterTitle
  const afterBadge = isOverview && meta.overviewAfterBadge ? meta.overviewAfterBadge : meta.afterBadge

  const problemText = isOverview
    ? project.overviewProblem || project.problemStatement || project.problemContext
    : project.problemStatement || project.problemContext
  const solutionText = isOverview
    ? project.overviewSolution || project.solutionStatement || project.summary
    : project.solutionStatement || project.summary

  const scenario = getScenario(project.diagramType, readingMode)

  return (
    <div ref={sectionRef} className="space-y-5">
      {/* Header + Quick Snap Pills */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span
            className={`text-xs font-semibold uppercase tracking-wider font-sans block ${
              isBlueprint ? 'text-sky-300/80 font-mono' : 'text-neutral-400'
            }`}
          >
            Problem → Solution
          </span>
          <h2
            className={`text-2xl font-semibold font-sans mt-1 ${
              isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
            }`}
          >
            {isOverview ? 'Where Things Break vs Smooth Completion' : 'Failure Path vs Resilient Execution'}
          </h2>
        </div>

        {/* Snap Presets */}
        <div
          className={`inline-flex items-center gap-1 p-1 rounded-full border text-xs font-sans self-start sm:self-auto ${
            isBlueprint
              ? 'bg-[#0F2544]/80 border-sky-300/20'
              : 'bg-neutral-100 border-neutral-200/80'
          }`}
        >
          {[
            { id: 'before' as const, label: 'Before', val: 94 },
            { id: 'split' as const, label: 'Split', val: 50 },
            { id: 'after' as const, label: 'After', val: 6 },
          ].map((preset) => {
            const isActive = activePreset === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSnap(preset.val, preset.id)}
                className={`px-3 py-1 rounded-full font-medium transition-all cursor-pointer ${
                  isActive
                    ? isBlueprint
                      ? 'bg-sky-400/20 text-sky-100 border border-sky-300/30'
                      : 'bg-white text-neutral-950 shadow-sm'
                    : isBlueprint
                    ? 'text-sky-300/75 hover:text-white'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Split 4-Step Story Canvas */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative select-none touch-none rounded-2xl border overflow-hidden cursor-ew-resize shadow-sm ${
          isBlueprint
            ? 'border-sky-300/25 bg-[#0A192F]'
            : 'border-neutral-200/80 bg-white'
        }`}
        style={{ height: '264px' }}
      >
        {/* Base Layer: AFTER (Smooth Uninterrupted 4-Step Flow) */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6"
          style={{
            background: isBlueprint
              ? `linear-gradient(135deg, rgba(15, 37, 68, 0.92), ${accent.hexLight})`
              : `linear-gradient(135deg, #ffffff 30%, ${accent.hexLight} 100%)`,
          }}
        >
          <div className="flex items-center justify-end gap-2">
            <span
              className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border shadow-sm"
              style={{
                color: isBlueprint ? '#F0F6FC' : accent.hex,
                borderColor: accent.hexBorder,
                backgroundColor: isBlueprint ? 'rgba(10, 25, 47, 0.75)' : '#ffffff',
              }}
            >
              ✓ {afterBadge}
            </span>
          </div>

          <div className="w-full h-36 flex items-center justify-center">
            <StoryFlowSVG
              steps={scenario.after}
              mode="after"
              accentHex={accent.hex}
              isBlueprint={isBlueprint}
            />
          </div>

          <div className="flex items-center justify-end">
            <span
              className={`text-xs font-semibold font-sans ${
                isBlueprint ? 'text-sky-100' : 'text-neutral-800'
              }`}
            >
              After: {afterTitle}
            </span>
          </div>
        </div>

        {/* Top Clipped Layer: BEFORE (Stalled / Breaking 4-Step Flow) */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6"
          style={{
            clipPath: clipStyle,
            background: isBlueprint
              ? 'linear-gradient(135deg, #17152b 0%, #261626 100%)'
              : 'linear-gradient(135deg, #fafafa 0%, #fef2f2 100%)',
          }}
        >
          <div className="flex items-center justify-start gap-2">
            <span
              className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border shadow-sm ${
                isBlueprint
                  ? 'bg-rose-950/80 border-rose-400/40 text-rose-200'
                  : 'bg-white border-rose-200 text-rose-700'
              }`}
            >
              ✕ {beforeBadge}
            </span>
          </div>

          <div className="w-full h-36 flex items-center justify-center">
            <StoryFlowSVG
              steps={scenario.before}
              mode="before"
              accentHex={accent.hex}
              isBlueprint={isBlueprint}
            />
          </div>

          <div className="flex items-center justify-start">
            <span
              className={`text-xs font-semibold font-sans ${
                isBlueprint ? 'text-rose-200' : 'text-rose-900'
              }`}
            >
              Before: {beforeTitle}
            </span>
          </div>
        </motion.div>

        {/* Weighty Draggable Divider Line & Grip Handle */}
        <motion.div
          role="slider"
          tabIndex={0}
          aria-label="Drag to compare before and after flows"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={sliderVal}
          onKeyDown={handleKeyDown}
          className="absolute top-0 bottom-0 z-20 flex items-center justify-center focus:outline-none group"
          style={{ left: leftStyle, transform: 'translateX(-50%)' }}
        >
          {/* Heavy Divider Seam with glow */}
          <div
            className="w-[3px] h-full"
            style={{
              backgroundColor: accent.hex,
              boxShadow: `0 0 12px ${accent.hexBorder}`,
            }}
          />

          {/* Pulsing Ring around Grip before first interaction */}
          {!hasInteracted && (
            <span
              className="absolute w-14 h-16 rounded-full animate-ping opacity-25 pointer-events-none"
              style={{ backgroundColor: accent.hex }}
            />
          )}

          {/* Weighty Vertical Pill Grip Handle */}
          <div
            className={`absolute w-11 h-14 rounded-full border-2 shadow-lg flex flex-col items-center justify-center gap-0.5 transition-transform duration-150 group-hover:scale-105 group-active:scale-95 ${
              isBlueprint
                ? 'bg-[#0F2544] text-white'
                : 'bg-white text-neutral-900'
            }`}
            style={{ borderColor: accent.hex }}
          >
            <MoveHorizontal className="w-4 h-4" style={{ color: accent.hex }} />
            <div className="flex gap-0.5">
              <span className="w-1 h-1 rounded-full bg-current opacity-35" />
              <span className="w-1 h-1 rounded-full bg-current opacity-35" />
              <span className="w-1 h-1 rounded-full bg-current opacity-35" />
            </div>
          </div>

          {/* Floating Callout Pill ("Slide left to view solution") */}
          <AnimatePresence>
            {!hasInteracted && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                className="absolute top-3.5 whitespace-nowrap pointer-events-none px-3 py-1 rounded-full text-[11px] font-sans font-semibold shadow-md border flex items-center gap-1.5"
                style={{
                  backgroundColor: isBlueprint ? '#0F2544' : '#18181B',
                  color: '#FFFFFF',
                  borderColor: accent.hexBorder,
                }}
              >
                <span style={{ color: accent.hex }}>←</span>
                <span>Slide left to view solution</span>
                <span style={{ color: accent.hex }}>→</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Plain-English Concise Text Cards Underneath */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
            isBlueprint
              ? 'bg-[#0F2544]/75 border-sky-300/20'
              : 'bg-neutral-50/75 border-neutral-200/70'
          }`}
        >
          <span
            className={`text-xs font-semibold tracking-wider uppercase font-sans block mb-1.5 ${
              isBlueprint ? 'text-rose-300' : 'text-neutral-400'
            }`}
          >
            The Problem
          </span>
          <p
            className={`text-sm font-sans leading-relaxed ${
              isBlueprint ? 'text-sky-100/90' : 'text-neutral-700'
            }`}
          >
            {problemText}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
            isBlueprint
              ? 'bg-[#0F2544]/75 border-sky-300/20'
              : 'bg-neutral-50/75 border-neutral-200/70'
          }`}
        >
          <span
            className="text-xs font-semibold tracking-wider uppercase font-sans block mb-1.5"
            style={{ color: accent.hex }}
          >
            The Solution
          </span>
          <p
            className={`text-sm font-sans leading-relaxed ${
              isBlueprint ? 'text-sky-100/90' : 'text-neutral-700'
            }`}
          >
            {solutionText}
          </p>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   4-Step Start-to-End Story SVG (Aligned Columns so 50% Split Never Chops!)
   Cols: [18..166], [204..352], --50% gutter (x=380)--, [408..556], [594..742]
   ========================================================================= */
function StoryFlowSVG({
  steps,
  mode,
  accentHex,
  isBlueprint,
}: {
  steps: [StepBoxData, StepBoxData, StepBoxData, StepBoxData]
  mode: 'before' | 'after'
  accentHex: string
  isBlueprint: boolean
}) {
  const cols = [
    { x: 18, cx: 92 },
    { x: 204, cx: 278 },
    { x: 408, cx: 482 },
    { x: 594, cx: 668 },
  ]
  const boxW = 148
  const boxH = 76
  const boxY = 40
  const midY = boxY + boxH / 2

  const isBefore = mode === 'before'
  const cardFill = isBlueprint ? '#0A192F' : '#FFFFFF'
  const textPrimary = isBlueprint ? '#F0F6FC' : '#18181B'
  const textMuted = isBlueprint ? '#93C5FD' : '#71717A'

  return (
    <svg viewBox="0 0 760 156" className="w-full max-w-4xl h-auto font-sans">
      {/* Connectors */}
      {isBefore ? (
        <g>
          {/* Step 1 -> Step 2 (Red attempt path) */}
          <path d={`M ${cols[0].x + boxW} ${midY} L ${cols[1].x} ${midY}`} stroke="#E11D48" strokeWidth="2.2" />
          {/* Step 2 -> Step 3 (Fractured break path across 50% corridor) */}
          <path d={`M ${cols[1].x + boxW} ${midY} L ${cols[2].x} ${midY}`} stroke="#FB7185" strokeWidth="2" strokeDasharray="4 4" />
          {/* Step 3 -> Step 4 (Broken failure path) */}
          <path d={`M ${cols[2].x + boxW} ${midY} L ${cols[3].x} ${midY}`} stroke="#FDA4AF" strokeWidth="2" strokeDasharray="4 4" />

          {/* Moving Packet stalls entering Step 3 */}
          <circle r="4" fill="#E11D48">
            <animateMotion
              dur="2.4s"
              repeatCount="indefinite"
              path={`M ${cols[0].cx} ${midY} L ${cols[2].cx - 12} ${midY}`}
            />
          </circle>
        </g>
      ) : (
        <g>
          {/* Continuous uninterrupted path Step 1 -> 2 -> 3 -> 4 */}
          <path
            d={`M ${cols[0].cx} ${midY} L ${cols[3].cx} ${midY}`}
            stroke={accentHex}
            strokeWidth="2.5"
            strokeOpacity="0.85"
          />
          <circle r="4.5" fill={accentHex}>
            <animateMotion
              dur="2.3s"
              repeatCount="indefinite"
              path={`M ${cols[0].cx} ${midY} L ${cols[3].cx} ${midY}`}
            />
          </circle>
        </g>
      )}

      {/* 4 Step Cards */}
      {steps.map((st, idx) => {
        const col = cols[idx]
        const isErrorCard = isBefore && idx >= 2
        const isSuccessEnd = !isBefore && idx === 3

        const stroke = isErrorCard
          ? '#E11D48'
          : isBefore
          ? '#FDA4AF'
          : accentHex

        const fill = isSuccessEnd
          ? (isBlueprint ? '#0F2544' : '#FFFFFF')
          : cardFill

        return (
          <g key={idx}>
            {/* Card Box */}
            <rect
              x={col.x}
              y={boxY}
              width={boxW}
              height={boxH}
              rx="12"
              fill={fill}
              stroke={stroke}
              strokeWidth={isErrorCard || idx >= 1 ? 2 : 1.5}
              strokeDasharray={isBefore && idx === 3 ? '5 3' : undefined}
            />

            {/* Step Tag Pill */}
            <rect
              x={col.x + 12}
              y={boxY - 9}
              width="70"
              height="18"
              rx="9"
              fill={isErrorCard ? '#E11D48' : isBefore ? '#FFF1F2' : isSuccessEnd ? accentHex : cardFill}
              stroke={isErrorCard ? '#E11D48' : stroke}
              strokeWidth="1"
            />
            <text
              x={col.x + 47}
              y={boxY + 3}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="bold"
              className="font-mono"
              fill={isErrorCard || isSuccessEnd ? '#FFFFFF' : isBefore ? '#BE123C' : accentHex}
            >
              {st.stepNum}
            </text>

            {/* Card Title */}
            <text
              x={col.cx}
              y={boxY + 34}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={isErrorCard ? '#E11D48' : textPrimary}
            >
              {st.title}
            </text>

            {/* Card Sub-explanation */}
            <text
              x={col.cx}
              y={boxY + 54}
              textAnchor="middle"
              fontSize="10"
              fill={isSuccessEnd ? accentHex : textMuted}
            >
              {st.sub}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
