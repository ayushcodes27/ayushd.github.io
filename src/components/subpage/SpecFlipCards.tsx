import { useState } from 'react'
import { RotateCw } from 'lucide-react'
import { AccentTheme, EngineeringSpec, ReadingMode, SpecVisualType } from '../../data/projects'

function MicroIllustration({
  visualType = 'race-lock',
  accentHex,
  isBlueprint,
}: {
  visualType?: SpecVisualType
  accentHex: string
  isBlueprint: boolean
}) {
  const strokeMuted = isBlueprint ? 'rgba(147, 197, 253, 0.4)' : '#CBD5E1'
  const surface = isBlueprint ? '#0A192F' : '#FFFFFF'
  const textFill = isBlueprint ? '#E0F2FE' : '#334155'

  switch (visualType) {
    case 'race-lock':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <line x1="14" y1="18" x2="72" y2="26" stroke={accentHex} strokeWidth="2" />
          <line x1="14" y1="38" x2="66" y2="30" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="74" y="14" width="32" height="28" rx="6" fill={surface} stroke={accentHex} strokeWidth="1.8" />
          <circle cx="90" cy="28" r="5" fill={accentHex} />
          <line x1="106" y1="28" x2="162" y2="28" stroke={accentHex} strokeWidth="2" />
          <text x="142" y="19" fontSize="8" className="font-mono" fill={accentHex}>PASS</text>
          <text x="20" y="50" fontSize="8" className="font-mono" fill="#D97706">DUP BLOCKED</text>
        </svg>
      )
    case 'outbox-cdc':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="14" y="12" width="46" height="32" rx="5" fill={surface} stroke={strokeMuted} strokeWidth="1.4" />
          <rect x="20" y="19" width="34" height="7" rx="2" fill={accentHex} fillOpacity="0.35" />
          <rect x="20" y="30" width="34" height="7" rx="2" fill={strokeMuted} fillOpacity="0.4" />
          <line x1="62" y1="28" x2="94" y2="28" stroke={accentHex} strokeWidth="2" />
          <rect x="96" y="15" width="70" height="26" rx="13" fill={surface} stroke={accentHex} strokeWidth="1.6" />
          <circle cx="116" cy="28" r="4" fill={accentHex} />
          <circle cx="132" cy="28" r="4" fill={accentHex} fillOpacity="0.65" />
          <circle cx="148" cy="28" r="4" fill={accentHex} fillOpacity="0.35" />
        </svg>
      )
    case 'balance-scale':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <line x1="90" y1="12" x2="90" y2="44" stroke={strokeMuted} strokeWidth="2" />
          <line x1="68" y1="44" x2="112" y2="44" stroke={strokeMuted} strokeWidth="2" />
          <line x1="38" y1="20" x2="142" y2="20" stroke={accentHex} strokeWidth="2.2" />
          <rect x="24" y="24" width="38" height="14" rx="4" fill={surface} stroke={accentHex} />
          <text x="43" y="34" textAnchor="middle" fontSize="7.5" className="font-mono" fill={textFill}>DEBIT</text>
          <rect x="118" y="24" width="40" height="14" rx="4" fill={surface} stroke={accentHex} />
          <text x="138" y="34" textAnchor="middle" fontSize="7.5" className="font-mono" fill={textFill}>CREDIT</text>
        </svg>
      )
    case 'dual-vision':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="14" y="10" width="38" height="36" rx="5" fill={surface} stroke={strokeMuted} />
          <line x1="22" y1="20" x2="44" y2="20" stroke={strokeMuted} strokeWidth="2" />
          <line x1="22" y1="28" x2="40" y2="28" stroke={strokeMuted} strokeWidth="2" />
          <line x1="52" y1="20" x2="92" y2="14" stroke={accentHex} strokeWidth="1.6" />
          <line x1="52" y1="36" x2="92" y2="42" stroke={accentHex} strokeWidth="1.6" />
          <rect x="92" y="6" width="54" height="16" rx="4" fill={surface} stroke={accentHex} />
          <text x="119" y="17" textAnchor="middle" fontSize="7.5" className="font-mono" fill={textFill}>Obs A</text>
          <rect x="92" y="34" width="54" height="16" rx="4" fill={surface} stroke={accentHex} />
          <text x="119" y="45" textAnchor="middle" fontSize="7.5" className="font-mono" fill={textFill}>Obs B</text>
          <circle cx="164" cy="28" r="8" fill={accentHex} />
          <text x="164" y="31" textAnchor="middle" fontSize="8" fill="#FFFFFF" fontWeight="bold">✓</text>
        </svg>
      )
    case 'cyclic-loop':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="20" y="14" width="46" height="26" rx="6" fill={surface} stroke={accentHex} />
          <text x="43" y="30" textAnchor="middle" fontSize="8" className="font-mono" fill={textFill}>Parse</text>
          <rect x="112" y="14" width="48" height="26" rx="6" fill={surface} stroke={accentHex} />
          <text x="136" y="30" textAnchor="middle" fontSize="8" className="font-mono" fill={textFill}>Check</text>
          <line x1="66" y1="22" x2="112" y2="22" stroke={accentHex} strokeWidth="1.8" />
          <path d="M 136 40 C 136 52, 43 52, 43 40" fill="none" stroke={accentHex} strokeWidth="1.6" strokeDasharray="3 3" />
        </svg>
      )
    case 'sha-guard':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="18" y="12" width="58" height="32" rx="6" fill={surface} stroke={accentHex} />
          <text x="47" y="31" textAnchor="middle" fontSize="9" className="font-mono" fill={accentHex}>9/9 ✓</text>
          <line x1="76" y1="28" x2="102" y2="28" stroke={accentHex} strokeWidth="1.8" />
          <rect x="102" y="12" width="62" height="32" rx="6" fill={surface} stroke={strokeMuted} />
          <text x="133" y="31" textAnchor="middle" fontSize="8" className="font-mono" fill={textFill}>#e3b0c4</text>
        </svg>
      )
    case 'stomp-fanout':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <circle cx="38" cy="28" r="14" fill={surface} stroke={accentHex} strokeWidth="1.8" />
          <text x="38" y="31" textAnchor="middle" fontSize="7.5" className="font-mono" fill={accentHex}>WS</text>
          <line x1="52" y1="28" x2="108" y2="12" stroke={accentHex} strokeWidth="1.6" />
          <line x1="52" y1="28" x2="108" y2="28" stroke={accentHex} strokeWidth="1.6" />
          <line x1="52" y1="28" x2="108" y2="44" stroke={accentHex} strokeWidth="1.6" />
          <rect x="110" y="6" width="52" height="12" rx="3" fill={surface} stroke={accentHex} />
          <rect x="110" y="22" width="52" height="12" rx="3" fill={surface} stroke={accentHex} />
          <rect x="110" y="38" width="52" height="12" rx="3" fill={surface} stroke={accentHex} />
        </svg>
      )
    case 'version-lock':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="18" y="14" width="44" height="28" rx="6" fill={surface} stroke={accentHex} />
          <text x="40" y="31" textAnchor="middle" fontSize="9" className="font-mono" fill={textFill}>v14</text>
          <line x1="62" y1="28" x2="112" y2="28" stroke={accentHex} strokeWidth="2" />
          <rect x="112" y="14" width="48" height="28" rx="6" fill={surface} stroke={accentHex} strokeWidth="2" />
          <text x="136" y="31" textAnchor="middle" fontSize="9" fontWeight="bold" className="font-mono" fill={accentHex}>v15 ✓</text>
        </svg>
      )
    case 'audio-wave':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          {[14, 24, 34, 18, 38, 22, 30, 14].map((barH, i) => (
            <rect
              key={i}
              x={38 + i * 14}
              y={28 - barH / 2}
              width="7"
              height={barH}
              rx="3.5"
              fill={accentHex}
              fillOpacity={0.45 + (i % 3) * 0.25}
            />
          ))}
        </svg>
      )
    case 'loom-threads':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          {[12, 20, 28, 36, 44].map((yPos, i) => (
            <g key={i}>
              <line x1="16" y1={yPos} x2="160" y2={yPos} stroke={accentHex} strokeWidth="1.5" strokeOpacity={0.35 + i * 0.14} />
              <circle cx={40 + i * 24} cy={yPos} r="2.8" fill={accentHex} />
            </g>
          ))}
        </svg>
      )
    case 'telemetry-bus':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="18" y="16" width="40" height="24" rx="5" fill={surface} stroke={accentHex} />
          <text x="38" y="31" textAnchor="middle" fontSize="8" className="font-mono" fill={textFill}>Edge</text>
          <path d="M 58 28 L 116 28" stroke={accentHex} strokeWidth="2" strokeDasharray="4 3" />
          <rect x="116" y="16" width="46" height="24" rx="12" fill={surface} stroke={accentHex} />
          <text x="139" y="31" textAnchor="middle" fontSize="8" className="font-mono" fill={accentHex}>Kafka</text>
        </svg>
      )
    case 'xgboost-gate':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="18" y="14" width="54" height="28" rx="6" fill={surface} stroke={accentHex} />
          <text x="45" y="31" textAnchor="middle" fontSize="8.5" className="font-mono" fill={textFill}>Score</text>
          <line x1="72" y1="22" x2="112" y2="14" stroke="#10B981" strokeWidth="1.8" />
          <line x1="72" y1="34" x2="112" y2="42" stroke="#EF4444" strokeWidth="1.8" />
          <rect x="112" y="6" width="52" height="16" rx="4" fill={surface} stroke="#10B981" />
          <text x="138" y="17" textAnchor="middle" fontSize="7.5" className="font-mono" fill="#10B981">0.04 OK</text>
          <rect x="112" y="34" width="52" height="16" rx="4" fill={surface} stroke="#EF4444" />
          <text x="138" y="45" textAnchor="middle" fontSize="7.5" className="font-mono" fill="#EF4444">0.96 DROP</text>
        </svg>
      )
    case 'duckdb-vector':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          {[0, 1, 2, 3].map((col) => (
            <g key={col}>
              <rect x={26 + col * 34} y="10" width="24" height="36" rx="4" fill={surface} stroke={accentHex} strokeOpacity={0.5 + col * 0.15} />
              <line x1={30 + col * 34} y1="22" x2={46 + col * 34} y2="22" stroke={accentHex} strokeWidth="2" />
              <line x1={30 + col * 34} y1="32" x2={46 + col * 34} y2="32" stroke={accentHex} strokeWidth="2" />
            </g>
          ))}
        </svg>
      )
    case 'dbt-star':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <line x1="90" y1="28" x2="40" y2="14" stroke={accentHex} strokeWidth="1.5" />
          <line x1="90" y1="28" x2="140" y2="14" stroke={accentHex} strokeWidth="1.5" />
          <line x1="90" y1="28" x2="40" y2="42" stroke={accentHex} strokeWidth="1.5" />
          <line x1="90" y1="28" x2="140" y2="42" stroke={accentHex} strokeWidth="1.5" />
          <rect x="70" y="18" width="40" height="20" rx="5" fill={surface} stroke={accentHex} strokeWidth="2" />
          <text x="90" y="31" textAnchor="middle" fontSize="7.5" className="font-mono" fill={accentHex}>5 MARTS</text>
          <circle cx="40" cy="14" r="6" fill={surface} stroke={strokeMuted} />
          <circle cx="140" cy="14" r="6" fill={surface} stroke={strokeMuted} />
          <circle cx="40" cy="42" r="6" fill={surface} stroke={strokeMuted} />
          <circle cx="140" cy="42" r="6" fill={surface} stroke={strokeMuted} />
        </svg>
      )
    case 'parquet-pack':
      return (
        <svg viewBox="0 0 180 56" className="w-full h-14">
          <rect x="18" y="12" width="48" height="32" rx="4" fill={surface} stroke={strokeMuted} />
          <text x="42" y="31" textAnchor="middle" fontSize="7.5" className="font-mono" fill={textFill}>Supabase</text>
          <line x1="66" y1="28" x2="98" y2="28" stroke={accentHex} strokeWidth="2" />
          <rect x="102" y="14" width="60" height="28" rx="5" fill={surface} stroke={accentHex} strokeWidth="2" />
          <text x="132" y="31" textAnchor="middle" fontSize="8" className="font-mono" fill={accentHex}>0.18s UI ✓</text>
        </svg>
      )
  }
}

export default function SpecFlipCards({
  specs,
  accent,
  isBlueprint,
  readingMode,
}: {
  specs: EngineeringSpec[]
  accent: AccentTheme
  isBlueprint: boolean
  readingMode: ReadingMode
}) {
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({})
  const isOverview = readingMode === 'overview'

  const toggleFlip = (idx: number) => {
    setFlippedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
      {specs.map((item, idx) => {
        const isFlipped = Boolean(flippedMap[idx])
        const title = isOverview && item.overviewTitle ? item.overviewTitle : item.title
        const subtitle = isOverview && item.overviewSubtitle ? item.overviewSubtitle : item.subtitle
        const detail = isOverview && item.overviewDetail ? item.overviewDetail : item.detail

        return (
          <div
            key={idx}
            onClick={() => toggleFlip(idx)}
            onMouseEnter={() => setFlippedMap((prev) => ({ ...prev, [idx]: true }))}
            onMouseLeave={() => setFlippedMap((prev) => ({ ...prev, [idx]: false }))}
            className="perspective-1000 h-44 cursor-pointer select-none"
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggleFlip(idx)
              }
            }}
          >
            <div
              className={`relative w-full h-full preserve-3d transition-transform duration-500 ease-out ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div
                className={`absolute inset-0 backface-hidden rounded-xl border p-4 flex flex-col justify-between shadow-sm ${
                  isBlueprint
                    ? 'bg-[#0F2544]/85 border-sky-300/25'
                    : 'bg-white border-neutral-200/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${
                      isBlueprint ? 'text-sky-300/70' : 'text-neutral-400'
                    }`}
                  >
                    {isOverview ? `Feature 0${idx + 1}` : `Spec 0${idx + 1}`}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-sans ${
                      isBlueprint ? 'text-sky-300/70' : 'text-neutral-400'
                    }`}
                  >
                    <RotateCw className="w-3 h-3" />
                    <span>Flip</span>
                  </span>
                </div>

                <div className="my-auto">
                  <MicroIllustration
                    visualType={item.visualType}
                    accentHex={accent.hex}
                    isBlueprint={isBlueprint}
                  />
                </div>

                <div>
                  <h4
                    className={`text-sm font-semibold font-sans leading-tight ${
                      isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-950'
                    }`}
                  >
                    {title}
                  </h4>
                  {subtitle && (
                    <p
                      className="text-[11px] font-sans mt-0.5 truncate"
                      style={{ color: accent.hex }}
                    >
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className={`absolute inset-0 backface-hidden rotate-y-180 rounded-xl border p-5 flex flex-col justify-between shadow-sm ${
                  isBlueprint
                    ? 'bg-[#0A192F] border-sky-300/35'
                    : 'bg-neutral-50 border-neutral-200'
                }`}
                style={{
                  borderTopWidth: '3px',
                  borderTopColor: accent.hex,
                }}
              >
                <div>
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-wider block mb-1.5"
                    style={{ color: accent.hex }}
                  >
                    {title}
                  </span>
                  <p
                    className={`text-xs font-sans leading-relaxed ${
                      isBlueprint ? 'text-sky-100/90' : 'text-neutral-700'
                    }`}
                  >
                    {detail}
                  </p>
                </div>

                <div
                  className={`text-[10px] font-mono ${
                    isBlueprint ? 'text-sky-300/60' : 'text-neutral-400'
                  }`}
                >
                  {isOverview ? 'Why It Matters' : 'Engineering Guarantee'}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
