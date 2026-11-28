import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { AccentTheme, ProjectItem, ReadingMode } from '../../data/projects'

interface IsometricArchitectureProps {
  project: ProjectItem
  accent: AccentTheme
  isBlueprint: boolean
  readingMode: ReadingMode
  activeLayerIndex: number
  setActiveLayerIndex: (idx: number) => void
}

interface LayerTopologyMeta {
  tag: string
  receivesFrom: string
  connectsTo: string
}

function getLayerMeta(
  diagramType: ProjectItem['diagramType'],
  layerIdx: number,
  readingMode: ReadingMode
): LayerTopologyMeta {
  const ov = readingMode === 'overview'
  switch (diagramType) {
    case 'ledgerflow':
      return [
        { tag: 'LAYER 01', receivesFrom: ov ? 'User Payment App' : 'REST / JSON Client', connectsTo: ov ? 'Backup Receipt DB' : 'Postgres Outbox Table' },
        { tag: 'LAYER 02', receivesFrom: ov ? 'Backup Receipt DB' : 'Outbox Pending Rows', connectsTo: ov ? 'Transfer Coordinator' : 'Apache Kafka Topics' },
        { tag: 'LAYER 03', receivesFrom: ov ? 'Transfer Message Queue' : 'Kafka Consumer Group', connectsTo: ov ? 'Duplicate Lock (Memory)' : 'Redis Distributed Mutex' },
        { tag: 'LAYER 04', receivesFrom: ov ? 'Verified Payment Check' : 'Saga Coordinator', connectsTo: ov ? 'Permanent Accounting Log' : 'Postgres Debit/Credit Ledger' },
      ][layerIdx]
    case 'docagent':
      return [
        { tag: 'GATEWAY', receivesFrom: ov ? 'Review UI / Accounting' : 'Streamlit & ERP Webhooks', connectsTo: ov ? 'Workflow Coordinator' : 'LangGraph StateGraph' },
        { tag: 'ORCHESTRATOR', receivesFrom: 'FastAPI Gateway', connectsTo: ov ? 'AI Readers & Duplicate Gate' : 'Obs A/B + SHA-256 + Audit DB' },
        { tag: 'INTELLIGENCE', receivesFrom: 'LangGraph Runner', connectsTo: ov ? 'Fraud Flags & Self-Checks' : 'GPT Failover & Z-Score Alerts' },
        { tag: 'PERSISTENCE', receivesFrom: 'LangGraph Runner', connectsTo: ov ? 'Saved Invoices & History' : '$0 Dedupe Gate + Audit Chain' },
      ][layerIdx]
    case 'clinicflow':
      return [
        { tag: 'GATEWAY', receivesFrom: ov ? 'Staff & Patient Screens' : 'React SPA & REST', connectsTo: ov ? 'Scheduling Brain' : 'Orchestration Engine' },
        { tag: 'ORCHESTRATOR', receivesFrom: 'Spring Boot Gateway', connectsTo: ov ? 'Storage & Live Monitors' : 'Redis/PG + STOMP + ShedLock' },
        { tag: 'PERSISTENCE', receivesFrom: 'Orchestration Engine', connectsTo: ov ? 'Conflict-Free Slots' : 'Redis Mutex & PG @Version' },
        { tag: 'REAL-TIME', receivesFrom: 'Orchestration Engine', connectsTo: ov ? 'Lobby TVs & Room Alerts' : 'STOMP Broadcast & Notifications' },
      ][layerIdx]
    case 'sage':
      return [
        { tag: 'TIER 1 EDGE', receivesFrom: ov ? 'Shoppers & Scrapers' : 'HTTP Edge Traffic', connectsTo: ov ? 'Store, AI Shield & Logs' : 'Upstream + XGBoost + Kafka' },
        { tag: 'FAST-PATH', receivesFrom: 'Tier 1 Loom Gateway', connectsTo: ov ? 'Protected Store Pages' : 'Protected E-Commerce APIs' },
        { tag: 'TIER 2 ML', receivesFrom: 'Tier 1 Gateway', connectsTo: ov ? '5-Min Block Memory' : 'Redis 7 (Lua + 5m ML Cache)' },
        { tag: 'OBSERVABILITY', receivesFrom: 'Tier 1 + Tier 2', connectsTo: ov ? 'Live Threat Dashboards' : 'Prometheus & Grafana' },
      ][layerIdx]
    case 'aviate':
      return [
        { tag: 'ORCHESTRATION', receivesFrom: ov ? 'Airline CSV Dataset' : 'BTS 6.4M Flight CSVs', connectsTo: ov ? 'Local Cleaner & Quality Checks' : 'DuckDB + dbt Core DAG' },
        { tag: 'PROCESSING', receivesFrom: 'BTS CSV Batch', connectsTo: ov ? 'Staging Database' : 'PostgreSQL Staging Warehouse' },
        { tag: 'MODELING', receivesFrom: 'PostgreSQL Staging', connectsTo: ov ? 'Verified Summary Tables' : '5 Star Marts (12 dbt Tests)' },
        { tag: 'CLOUD & UI', receivesFrom: 'publish_marts.py', connectsTo: ov ? 'Fast Route & Delay Charts' : 'Supabase DW → Next.js 15 UI' },
      ][layerIdx]
  }
}

/* =========================================================================
   Compact, Crisp Isometric 3D Building Blocks
   ========================================================================= */
function IsoBlock({
  x,
  y,
  w = 56,
  h = 26,
  d = 22,
  topFill,
  leftFill,
  rightFill,
  stroke,
  strokeWidth = 1.35,
}: {
  x: number
  y: number
  w?: number
  h?: number
  d?: number
  topFill: string
  leftFill: string
  rightFill: string
  stroke: string
  strokeWidth?: number
}) {
  const hw = w / 2
  const hh = h / 2
  const top = `${x},${y - hh} ${x + hw},${y} ${x},${y + hh} ${x - hw},${y}`
  const left = `${x - hw},${y} ${x},${y + hh} ${x},${y + hh + d} ${x - hw},${y + d}`
  const right = `${x},${y + hh} ${x + hw},${y} ${x + hw},${y + d} ${x},${y + hh + d}`

  return (
    <g>
      <polygon points={left} fill={leftFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={right} fill={rightFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={top} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  )
}

function IsoCylinder({
  x,
  y,
  rx = 26,
  ry = 11,
  h = 34,
  topFill,
  bodyFill,
  stroke,
  strokeWidth = 1.35,
}: {
  x: number
  y: number
  rx?: number
  ry?: number
  h?: number
  topFill: string
  bodyFill: string
  stroke: string
  strokeWidth?: number
}) {
  const bodyPath = `M ${x - rx} ${y} L ${x - rx} ${y + h} A ${rx} ${ry} 0 0 0 ${x + rx} ${y + h} L ${x + rx} ${y} Z`
  return (
    <g>
      <path d={bodyPath} fill={bodyFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path
        d={`M ${x - rx} ${y + h * 0.48} A ${rx} ${ry} 0 0 0 ${x + rx} ${y + h * 0.48}`}
        fill="none"
        stroke={stroke}
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  )
}

function IsoQueueTube({
  x,
  y,
  len = 58,
  r = 12,
  fill,
  endFill,
  stroke,
  strokeWidth = 1.35,
}: {
  x: number
  y: number
  len?: number
  r?: number
  fill: string
  endFill: string
  stroke: string
  strokeWidth?: number
}) {
  const half = len / 2
  const dx = half * 0.85
  const dy = half * 0.42
  const x1 = x - dx
  const y1 = y + dy
  const x2 = x + dx
  const y2 = y - dy

  return (
    <g>
      <path
        d={`M ${x1} ${y1 - r} L ${x2} ${y2 - r} A ${r * 0.68} ${r} 0 0 1 ${x2} ${y2 + r} L ${x1} ${y1 + r} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <ellipse cx={x1} cy={y1} rx={r * 0.68} ry={r} fill={endFill} stroke={stroke} strokeWidth={strokeWidth} />
      <path
        d={`M ${(x1 + x2) / 2} ${(y1 + y2) / 2 - r} A ${r * 0.68} ${r} 0 0 1 ${(x1 + x2) / 2} ${(y1 + y2) / 2 + r}`}
        fill="none"
        stroke={stroke}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
    </g>
  )
}

function ArchConnection({
  d,
  color,
  isHighlighted,
  dashed = false,
  reverse = false,
  label,
  labelX,
  labelY,
  isBlueprint = false,
  duration = 2.4,
}: {
  d: string
  color: string
  isHighlighted: boolean
  dashed?: boolean
  reverse?: boolean
  label?: string
  labelX?: number
  labelY?: number
  isBlueprint?: boolean
  duration?: number
}) {
  const pillW = label ? Math.max(46, label.length * 5.6 + 14) : 0

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={isHighlighted ? 2.1 : 1.35}
        strokeOpacity={isHighlighted ? 0.88 : 0.35}
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinecap="round"
      />
      {/* Subtle architectural link pulse */}
      <circle r={isHighlighted ? 3.2 : 2.1} fill={color} fillOpacity={isHighlighted ? 0.95 : 0.65}>
        <animateMotion
          dur={`${duration}s`}
          repeatCount="indefinite"
          keyPoints={reverse ? '1;0' : '0;1'}
          keyTimes="0;1"
          path={d}
        />
      </circle>
      {label && labelX !== undefined && labelY !== undefined && (
        <g transform={`translate(${labelX}, ${labelY})`}>
          <rect
            x={-pillW / 2}
            y="-9"
            width={pillW}
            height="16"
            rx="5"
            fill={isBlueprint ? '#0A192F' : '#FFFFFF'}
            stroke={isHighlighted ? color : isBlueprint ? 'rgba(147, 197, 253, 0.22)' : '#E2E8F0'}
            strokeWidth="0.9"
          />
          <text
            x="0"
            y="2.5"
            textAnchor="middle"
            fontSize="8.5"
            className="font-mono"
            fontWeight={isHighlighted ? '700' : '500'}
            fill={isHighlighted ? color : isBlueprint ? '#93C5FD' : '#64748B'}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  )
}

function ZonePlate({
  x,
  y,
  w,
  h,
  title,
  isBlueprint,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  isBlueprint: boolean
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="14"
        fill={isBlueprint ? 'rgba(15, 37, 68, 0.35)' : 'rgba(255, 255, 255, 0.65)'}
        stroke={isBlueprint ? 'rgba(147, 197, 253, 0.22)' : 'rgba(148, 163, 184, 0.32)'}
        strokeDasharray="4 4"
      />
      <text
        x={x + 14}
        y={y + 18}
        fontSize="9"
        fontWeight="bold"
        className="font-mono"
        letterSpacing="0.8"
        fill={isBlueprint ? 'rgba(147, 197, 253, 0.78)' : '#64748B'}
      >
        {title.toUpperCase()}
      </text>
    </g>
  )
}

export default function IsometricArchitecture({
  project,
  accent,
  isBlueprint,
  readingMode,
  activeLayerIndex,
  setActiveLayerIndex,
}: IsometricArchitectureProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const activeStep = project.lifecycle[activeLayerIndex] || project.lifecycle[0]
  const activeMeta = getLayerMeta(project.diagramType, activeLayerIndex, readingMode)
  const isOverview = readingMode === 'overview'

  // Subtle mouse-driven 3D isometric tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const nodeStyle = (layerIdx: number) => {
    const active = activeLayerIndex === layerIdx
    if (isBlueprint) {
      return {
        top: active ? '#173A69' : '#11294B',
        left: active ? '#0E2444' : '#0A192F',
        right: active ? '#133059' : '#0D213D',
        stroke: active ? accent.hex : 'rgba(147, 197, 253, 0.35)',
        strokeWidth: active ? 2.1 : 1.25,
        text: '#F0F6FC',
        sub: active ? '#BAE6FD' : '#7DD3FC',
        lift: active ? -4 : 0,
      }
    }
    return {
      top: active ? '#FFFFFF' : '#F8FAFC',
      left: active ? '#F1F5F9' : '#E2E8F0',
      right: active ? '#E2E8F0' : '#CBD5E1',
      stroke: active ? accent.hex : '#94A3B8',
      strokeWidth: active ? 2.2 : 1.25,
      text: '#0F172A',
      sub: active ? accent.hex : '#64748B',
      lift: active ? -4 : 0,
    }
  }

  const renderNode = ({
    x,
    y,
    layerIdx,
    shape,
    label,
    sub,
  }: {
    x: number
    y: number
    layerIdx: number
    shape: 'blades' | 'cube' | 'dual-cubes' | 'wide-hub' | 'cylinder' | 'tube' | 'tiles'
    label: string
    sub?: string
  }) => {
    const st = nodeStyle(layerIdx)
    const labelY = y + (shape === 'cylinder' ? 50 : shape === 'tube' ? 34 : shape === 'wide-hub' ? 46 : 44)

    return (
      <g
        onClick={() => setActiveLayerIndex(layerIdx)}
        className="cursor-pointer"
        style={{
          transform: `translateY(${st.lift}px)`,
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <ellipse
          cx={x}
          cy={y + (shape === 'cylinder' ? 35 : 28)}
          rx={shape === 'wide-hub' ? 54 : 30}
          ry={8}
          fill={isBlueprint ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.07)'}
        />

        {shape === 'blades' && (
          <g>
            <IsoBlock x={x} y={y + 7} w={54} h={24} d={11} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
            <IsoBlock x={x} y={y - 9} w={54} h={24} d={11} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
            <circle cx={x + 14} cy={y} r="2.1" fill={accent.hex} />
          </g>
        )}

        {shape === 'cube' && (
          <IsoBlock x={x} y={y - 4} w={56} h={26} d={22} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
        )}

        {shape === 'wide-hub' && (
          <IsoBlock x={x} y={y - 4} w={106} h={34} d={22} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
        )}

        {shape === 'dual-cubes' && (
          <g>
            <IsoBlock x={x - 13} y={y + 3} w={38} h={18} d={16} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
            <IsoBlock x={x + 14} y={y - 9} w={38} h={18} d={16} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
          </g>
        )}

        {shape === 'cylinder' && (
          <IsoCylinder x={x} y={y - 10} rx={26} ry={10} h={33} topFill={st.top} bodyFill={st.left} stroke={st.stroke} strokeWidth={st.strokeWidth} />
        )}

        {shape === 'tube' && (
          <IsoQueueTube x={x} y={y + 2} len={58} r={11.5} fill={st.left} endFill={st.top} stroke={st.stroke} strokeWidth={st.strokeWidth} />
        )}

        {shape === 'tiles' && (
          <g>
            <IsoBlock x={x - 12} y={y + 6} w={34} h={16} d={8} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
            <IsoBlock x={x + 12} y={y - 4} w={34} h={16} d={8} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
            <IsoBlock x={x} y={y - 14} w={34} h={16} d={8} topFill={st.top} leftFill={st.left} rightFill={st.right} stroke={st.stroke} strokeWidth={st.strokeWidth} />
          </g>
        )}

        <text
          x={x}
          y={labelY}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          className="font-sans"
          fill={st.text}
        >
          {label}
        </text>
        {sub && (
          <text
            x={x}
            y={labelY + 13}
            textAnchor="middle"
            fontSize="9"
            className="font-mono"
            fill={st.sub}
          >
            {sub}
          </text>
        )}
      </g>
    )
  }

  /* =========================================================================
     5 Zero-Overlap Architectural Topologies (viewBox 0 0 960 440)
     ========================================================================= */
  const renderArchitecture = () => {
    switch (project.diagramType) {
      case 'ledgerflow':
        return (
          <g>
            {/* 3 Non-overlapping structural zones with 2x2 internal clean spacing */}
            <ZonePlate x={18} y={22} w={186} h={396} title={isOverview ? 'Ingress' : 'Client & API'} isBlueprint={isBlueprint} />
            <ZonePlate x={222} y={22} w={498} h={396} title={isOverview ? 'Safe Relay & Engine' : 'Outbox & Event Pipeline'} isBlueprint={isBlueprint} />
            <ZonePlate x={738} y={22} w={204} h={396} title={isOverview ? 'Data & Locks' : 'State Stores'} isBlueprint={isBlueprint} />

            {/* Clean non-crossing orthogonal/curved architectural links */}
            <ArchConnection d="M 111 146 L 111 258" color={accent.hex} isHighlighted={activeLayerIndex === 0} label="REST / JSON" labelX={111} labelY={202} isBlueprint={isBlueprint} />
            <ArchConnection d="M 152 294 L 304 294" color={accent.hex} isHighlighted={activeLayerIndex === 0} label="Tx + Outbox" labelX={228} labelY={280} isBlueprint={isBlueprint} />
            <ArchConnection d="M 345 256 L 345 148" color={accent.hex} isHighlighted={activeLayerIndex === 1} label="Poll Pending" labelX={345} labelY={202} isBlueprint={isBlueprint} />
            <ArchConnection d="M 384 112 L 542 112" color={accent.hex} isHighlighted={activeLayerIndex === 1} label="Publish Event" labelX={463} labelY={98} isBlueprint={isBlueprint} />
            <ArchConnection d="M 585 148 L 585 258" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="Consume Event" labelX={585} labelY={202} isBlueprint={isBlueprint} />
            {/* Right fork to Postgres Ledger & Redis Lock */}
            <ArchConnection d="M 624 276 C 685 276, 740 112, 800 112" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="Debit / Credit" labelX={730} labelY={164} isBlueprint={isBlueprint} />
            <ArchConnection d="M 624 298 L 800 298" color="#F59E0B" isHighlighted={activeLayerIndex === 2} dashed label="Lock + Nonce" labelX={712} labelY={316} isBlueprint={isBlueprint} />

            {/* Nodes */}
            {renderNode({ x: 111, y: 112, layerIdx: 0, shape: 'tiles', label: isOverview ? 'Payment App' : 'Client App' })}
            {renderNode({ x: 111, y: 294, layerIdx: 0, shape: 'blades', label: 'Spring Boot API', sub: 'REST Endpoint' })}

            {renderNode({ x: 345, y: 294, layerIdx: 0, shape: 'cylinder', label: isOverview ? 'Receipt Backup' : 'Postgres Outbox', sub: 'ACID Queue' })}
            {renderNode({ x: 345, y: 112, layerIdx: 1, shape: 'cube', label: isOverview ? 'Background Relay' : 'Outbox Relay', sub: 'Worker Poll' })}
            {renderNode({ x: 585, y: 112, layerIdx: 1, shape: 'tube', label: 'Apache Kafka', sub: 'Event Broker' })}
            {renderNode({ x: 585, y: 294, layerIdx: 2, shape: 'cube', label: isOverview ? 'Transfer Engine' : 'Saga Consumer', sub: 'Auto-Refund' })}

            {renderNode({ x: 840, y: 112, layerIdx: 3, shape: 'cylinder', label: isOverview ? 'Final Ledger' : 'Postgres Ledger', sub: 'Debit / Credit' })}
            {renderNode({ x: 840, y: 294, layerIdx: 2, shape: 'cylinder', label: isOverview ? 'Duplicate Lock' : 'Redis Lock', sub: '0.8ms Mutex' })}
          </g>
        )

      case 'docagent':
        return (
          <g>
            {/* Top Ingress Tier -> Center StateGraph Orchestrator -> Left AI/Forensics & Right Cache/Audit */}
            <ZonePlate x={170} y={12} w={620} h={124} title={isOverview ? 'Upload Portal & API' : 'Presentation & FastAPI Gateway'} isBlueprint={isBlueprint} />
            <ZonePlate x={18} y={272} w={452} h={154} title={isOverview ? 'Two AI Readers & Fraud Check' : 'AI & Forensic Services'} isBlueprint={isBlueprint} />
            <ZonePlate x={490} y={272} w={452} h={154} title={isOverview ? 'Duplicate Gate & Audit History' : 'Dedupe Cache & Persistence'} isBlueprint={isBlueprint} />

            {/* Edges */}
            <ArchConnection d="M 366 68 L 594 68" color={accent.hex} isHighlighted={activeLayerIndex === 0} label="POST /process" labelX={480} labelY={54} isBlueprint={isBlueprint} />
            <ArchConnection d="M 610 92 L 516 172" color={accent.hex} isHighlighted={activeLayerIndex <= 1} label="Init State" labelX={584} labelY={138} isBlueprint={isBlueprint} />

            {/* Downward fan-out from LangGraph */}
            <ArchConnection d="M 418 202 L 106 312" color={accent.hex} isHighlighted={activeLayerIndex === 2} dashed label="Z-Score Check" labelX={236} labelY={248} isBlueprint={isBlueprint} />
            <ArchConnection d="M 438 214 L 248 312" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="Extract (Obs A)" labelX={344} labelY={256} isBlueprint={isBlueprint} />
            <ArchConnection d="M 284 344 L 356 344" color="#F59E0B" isHighlighted={activeLayerIndex === 2} dashed label="Obs B" labelX={320} labelY={328} isBlueprint={isBlueprint} />

            <ArchConnection d="M 522 214 L 610 312" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="SHA-256" labelX={564} labelY={256} isBlueprint={isBlueprint} />
            <ArchConnection d="M 542 202 L 818 312" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="Audit Log" labelX={696} labelY={248} isBlueprint={isBlueprint} />

            {/* Nodes */}
            {renderNode({ x: 326, y: 68, layerIdx: 0, shape: 'tiles', label: isOverview ? 'Review UI / ERP' : 'Streamlit / ERP', sub: 'Upload & HITL' })}
            {renderNode({ x: 634, y: 68, layerIdx: 0, shape: 'blades', label: 'FastAPI Gateway', sub: '/process • /resume' })}
            {renderNode({ x: 480, y: 196, layerIdx: 1, shape: 'wide-hub', label: isOverview ? 'Workflow Brain (9 Checks)' : 'LangGraph StateGraph', sub: isOverview ? 'Blocks dupes • Retries' : '9 Rules • 2-Retry • HITL' })}

            {renderNode({ x: 102, y: 344, layerIdx: 2, shape: 'cube', label: isOverview ? 'Fraud Check' : 'Forensics', sub: 'Z-Score Outliers' })}
            {renderNode({ x: 248, y: 344, layerIdx: 2, shape: 'dual-cubes', label: isOverview ? 'AI Reader A' : 'Gemini Vision', sub: 'Primary Reader' })}
            {renderNode({ x: 394, y: 344, layerIdx: 2, shape: 'cube', label: isOverview ? 'AI Reader B' : 'GPT-4o-mini', sub: 'Failover Verify' })}

            {renderNode({ x: 612, y: 344, layerIdx: 3, shape: 'cube', label: isOverview ? 'Duplicate Gate' : 'SHA-256 Cache', sub: '$0 Repeat Gate' })}
            {renderNode({ x: 822, y: 344, layerIdx: 3, shape: 'cylinder', label: isOverview ? 'Audit History' : 'PostgreSQL Audit', sub: 'Hash-Chained' })}
          </g>
        )

      case 'clinicflow':
        return (
          <g>
            {/* Top Clients -> Center Orchestrator -> Bottom-Left Persistence & Bottom-Right Real-Time Services */}
            <ZonePlate x={170} y={12} w={620} h={124} title={isOverview ? 'Staff & Security Check' : 'Clients & Spring Gateway'} isBlueprint={isBlueprint} />
            <ZonePlate x={18} y={272} w={422} h={154} title={isOverview ? 'Safe Booking Storage' : 'Persistence Layer'} isBlueprint={isBlueprint} />
            <ZonePlate x={460} y={272} w={482} h={154} title={isOverview ? 'Live Screens & Auto-Cleanup' : 'Real-Time Services'} isBlueprint={isBlueprint} />

            {/* Edges */}
            <ArchConnection d="M 366 68 L 594 68" color={accent.hex} isHighlighted={activeLayerIndex === 0} label="Book / Check-In" labelX={480} labelY={54} isBlueprint={isBlueprint} />
            <ArchConnection d="M 610 92 L 516 172" color={accent.hex} isHighlighted={activeLayerIndex <= 1} label="Dispatch" labelX={584} labelY={138} isBlueprint={isBlueprint} />

            <ArchConnection d="M 418 202 L 136 314" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="Lock" labelX={255} labelY={248} isBlueprint={isBlueprint} />
            <ArchConnection d="M 438 214 L 325 314" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="Persist" labelX={382} labelY={256} isBlueprint={isBlueprint} />

            <ArchConnection d="M 522 214 L 548 314" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="STOMP Live" labelX={536} labelY={256} isBlueprint={isBlueprint} />
            <ArchConnection d="M 542 202 L 702 314" color={accent.hex} isHighlighted={activeLayerIndex === 3} dashed label="No-Show Sweep" labelX={660} labelY={248} isBlueprint={isBlueprint} />
            <ArchConnection d="M 738 344 L 818 344" color={accent.hex} isHighlighted={activeLayerIndex === 3} />

            {/* Nodes */}
            {renderNode({ x: 326, y: 68, layerIdx: 0, shape: 'tiles', label: isOverview ? 'Doctor & Desk UI' : 'React / Vite SPA', sub: 'REST & STOMP' })}
            {renderNode({ x: 634, y: 68, layerIdx: 0, shape: 'blades', label: isOverview ? 'Access Gateway' : 'Spring Gateway', sub: 'JWT • RBAC' })}
            {renderNode({ x: 480, y: 196, layerIdx: 1, shape: 'wide-hub', label: isOverview ? 'Queue & Wait-Time Brain' : 'Orchestration Engine', sub: isOverview ? 'Live order & ETA' : 'Queue FSM • @Version • ETA' })}

            {renderNode({ x: 135, y: 344, layerIdx: 2, shape: 'cube', label: 'Redis Cache', sub: 'Slot Lock' })}
            {renderNode({ x: 325, y: 344, layerIdx: 2, shape: 'cylinder', label: 'PostgreSQL', sub: '@Version DB' })}

            {renderNode({ x: 546, y: 344, layerIdx: 3, shape: 'tube', label: isOverview ? 'Live Screen Sync' : 'WebSocket STOMP', sub: '34ms Fan-out' })}
            {renderNode({ x: 702, y: 344, layerIdx: 3, shape: 'cube', label: isOverview ? 'Auto Cleanup' : 'ShedLock', sub: 'No-Show Sweep' })}
            {renderNode({ x: 856, y: 344, layerIdx: 3, shape: 'tiles', label: 'Notifications', sub: 'Room Alerts' })}
          </g>
        )

      case 'sage':
        return (
          <g>
            {/* Strictly aligned Y=314 across all 3 bottom zones -> zero label overlaps */}
            <ZonePlate x={270} y={54} w={420} h={134} title={isOverview ? 'Front Gate Screening' : 'Tier 1: Reverse Proxy Gateway'} isBlueprint={isBlueprint} />
            <ZonePlate x={18} y={214} w={212} h={210} title={isOverview ? 'Real Shopper Lane' : 'Protected Upstream'} isBlueprint={isBlueprint} />
            <ZonePlate x={248} y={214} w={352} h={210} title={isOverview ? 'Background AI Shield' : 'Tier 2: ML & Redis 7'} isBlueprint={isBlueprint} />
            <ZonePlate x={618} y={214} w={324} h={210} title={isOverview ? 'Logs & Dashboards' : 'Stream & Grafana'} isBlueprint={isBlueprint} />

            {/* Top Incoming Traffic Badges */}
            <g transform="translate(360, 26)" onClick={() => setActiveLayerIndex(0)} className="cursor-pointer">
              <rect x="-74" y="-12" width="148" height="22" rx="11" fill={isBlueprint ? '#0F2544' : '#FFF1F2'} stroke="#F43F5E" strokeWidth="1.2" />
              <text x="0" y="3" textAnchor="middle" fontSize="9.5" fontWeight="bold" className="font-mono" fill="#E11D48">
                {isOverview ? 'Bots & Scrapers' : 'Scrapers & Crawlers'}
              </text>
            </g>
            <g transform="translate(600, 26)" onClick={() => setActiveLayerIndex(1)} className="cursor-pointer">
              <rect x="-74" y="-12" width="148" height="22" rx="11" fill={isBlueprint ? '#0F2544' : '#ECFDF5'} stroke="#10B981" strokeWidth="1.2" />
              <text x="0" y="3" textAnchor="middle" fontSize="9.5" fontWeight="bold" className="font-mono" fill="#059669">
                {isOverview ? 'Real Shoppers' : 'Human Shoppers'}
              </text>
            </g>

            {/* Edges */}
            <ArchConnection d="M 380 38 L 444 86" color="#F43F5E" isHighlighted={activeLayerIndex === 0} dashed duration={1.7} />
            <ArchConnection d="M 580 38 L 516 86" color="#10B981" isHighlighted={activeLayerIndex <= 1} duration={1.6} />

            {/* Left Clean Pass Highway */}
            <ArchConnection d="M 424 114 C 240 114, 124 164, 124 280" color="#10B981" isHighlighted={activeLayerIndex === 1} label="Allow 0.42ms" labelX={176} labelY={164} isBlueprint={isBlueprint} duration={1.5} />

            {/* Center: Tier 1 -> FastAPI XGBoost <-> Redis 7 */}
            <ArchConnection d="M 454 140 L 352 280" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="Score Session" labelX={390} labelY={202} isBlueprint={isBlueprint} />
            <ArchConnection d="M 378 314 L 474 314" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="5m Cache" labelX={426} labelY={298} isBlueprint={isBlueprint} />
            <ArchConnection d="M 512 280 L 502 140" color={accent.hex} isHighlighted={activeLayerIndex === 2} reverse dashed label="Ban Sync" labelX={518} labelY={202} isBlueprint={isBlueprint} />

            {/* Right: Kafka Async -> Grafana */}
            <ArchConnection d="M 536 114 C 660 114, 702 164, 702 282" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="Async Audit" labelX={690} labelY={164} isBlueprint={isBlueprint} />
            <ArchConnection d="M 738 314 L 822 314" color={accent.hex} isHighlighted={activeLayerIndex === 3} dashed label="Metrics" labelX={780} labelY={298} isBlueprint={isBlueprint} />

            {/* Nodes */}
            {renderNode({ x: 480, y: 112, layerIdx: 0, shape: 'wide-hub', label: isOverview ? 'Front Gate Shield' : 'Spring Boot Gateway', sub: isOverview ? 'Ban list & speed gate' : 'Java 21 Loom • Ban List' })}
            {renderNode({ x: 124, y: 314, layerIdx: 1, shape: 'blades', label: isOverview ? 'E-Commerce App' : 'Protected Web App', sub: 'Clean Upstream' })}
            {renderNode({ x: 340, y: 314, layerIdx: 2, shape: 'dual-cubes', label: isOverview ? 'AI Bot Detector' : 'FastAPI XGBoost', sub: 'Prod 7 & Shadow' })}
            {renderNode({ x: 512, y: 314, layerIdx: 2, shape: 'cylinder', label: isOverview ? 'Blocklist Memory' : 'Redis 7', sub: 'Lua + 5m Cache' })}
            {renderNode({ x: 702, y: 314, layerIdx: 3, shape: 'tube', label: 'Apache Kafka', sub: 'Telemetry Stream' })}
            {renderNode({ x: 860, y: 314, layerIdx: 3, shape: 'tiles', label: isOverview ? 'Threat Monitor' : 'Grafana / Prom', sub: 'Latency & Threats' })}
          </g>
        )

      case 'aviate':
        return (
          <g>
            {/* Top Source & Cloud UI zones + Bottom 4-column evenly spaced Docker Pipeline */}
            <ZonePlate x={18} y={14} w={240} h={142} title={isOverview ? 'Raw Airline Data' : 'Data Source'} isBlueprint={isBlueprint} />
            <ZonePlate x={520} y={14} w={422} h={142} title={isOverview ? 'Cloud DW & Dashboard' : 'Cloud DW & UI'} isBlueprint={isBlueprint} />
            <ZonePlate x={18} y={206} w={924} h={218} title={isOverview ? 'Automated Local Pipeline (Docker)' : 'Pipeline & Staging (Docker)'} isBlueprint={isBlueprint} />

            {/* Vertical Cross-Zone Edges passing cleanly through y=181 gap */}
            <ArchConnection d="M 172 114 C 242 152, 290 194, 344 252" color={accent.hex} isHighlighted={activeLayerIndex === 0} label="raw batch" labelX={258} labelY={181} isBlueprint={isBlueprint} />
            <ArchConnection d="M 595 252 C 595 194, 608 152, 624 114" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="publish_marts.py" labelX={595} labelY={181} isBlueprint={isBlueprint} />
            <ArchConnection d="M 672 78 L 792 78" color={accent.hex} isHighlighted={activeLayerIndex === 3} label="SQL / REST" labelX={732} labelY={62} isBlueprint={isBlueprint} />

            {/* Horizontal Pipeline Edges along y=288 */}
            <ArchConnection d="M 164 288 L 320 288" color={accent.hex} isHighlighted={activeLayerIndex === 0} dashed label="triggers" labelX={242} labelY={272} isBlueprint={isBlueprint} />
            <ArchConnection d="M 398 288 L 555 288" color={accent.hex} isHighlighted={activeLayerIndex === 1} label="bulk load" labelX={476} labelY={272} isBlueprint={isBlueprint} />
            <ArchConnection d="M 634 288 L 788 288" color={accent.hex} isHighlighted={activeLayerIndex === 2} label="transforms" labelX={711} labelY={272} isBlueprint={isBlueprint} />
            {/* Clean lower trigger arc well below all node subtitles (y=396) */}
            <ArchConnection d="M 125 322 C 260 404, 695 404, 830 322" color={accent.hex} isHighlighted={activeLayerIndex === 2} dashed label="triggers transform" labelX={478} labelY={392} isBlueprint={isBlueprint} duration={3.1} />

            {/* Nodes */}
            {renderNode({ x: 138, y: 76, layerIdx: 0, shape: 'tiles', label: 'BTS TranStats', sub: '6.4M Flight CSVs' })}
            {renderNode({ x: 125, y: 288, layerIdx: 0, shape: 'cube', label: isOverview ? 'Scheduler (Airflow)' : 'Apache Airflow', sub: 'Orchestration' })}
            {renderNode({ x: 360, y: 288, layerIdx: 1, shape: 'cylinder', label: isOverview ? 'Fast Cleaner (DuckDB)' : 'DuckDB Engine', sub: '14.2s In-Process' })}
            {renderNode({ x: 595, y: 288, layerIdx: 1, shape: 'cylinder', label: isOverview ? 'Staging Database' : 'Postgres Staging', sub: 'Cleaned Tables' })}
            {renderNode({ x: 830, y: 288, layerIdx: 2, shape: 'dual-cubes', label: 'dbt Core', sub: '5 Marts • 12 Tests' })}
            {renderNode({ x: 632, y: 76, layerIdx: 3, shape: 'cylinder', label: 'Supabase DW', sub: 'Cloud Postgres' })}
            {renderNode({ x: 834, y: 76, layerIdx: 3, shape: 'blades', label: 'Next.js 15 UI', sub: '0.18s Analytics' })}
          </g>
        )
    }
  }

  return (
    <div className="space-y-5">
      {/* Architecture Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span
            className={`text-xs font-semibold tracking-wider uppercase font-sans block ${
              isBlueprint ? 'text-sky-300/80 font-mono' : 'text-neutral-400'
            }`}
          >
            {isOverview ? 'How It Is Built' : 'Technical Architecture'}
          </span>
          <h2
            className={`text-2xl font-semibold font-sans mt-1 ${
              isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
            }`}
          >
            {isOverview ? 'System Blueprint' : 'System Architecture'}
          </h2>
          <p
            className={`text-sm font-sans mt-0.5 ${
              isBlueprint ? 'text-sky-200/75' : 'text-neutral-500'
            }`}
          >
            Click any architectural subsystem or layer tab below to inspect its role and structural links.
          </p>
        </div>

        <span
          className={`hidden md:inline-flex items-center gap-1.5 text-xs font-sans px-3 py-1 rounded-full border ${
            isBlueprint
              ? 'bg-[#0F2544]/75 border-sky-300/25 text-sky-200'
              : 'bg-neutral-50 border-neutral-200 text-neutral-500'
          }`}
        >
          <span>Inspect layers:</span>
          <kbd className="font-mono text-[11px] font-semibold">←</kbd>
          <kbd className="font-mono text-[11px] font-semibold">→</kbd>
        </span>
      </div>

      {/* Mouse-Tilting Isometric 3D Architecture Canvas */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="perspective-1000"
      >
        <motion.div
          style={{ rotateX, rotateY }}
          className={`rounded-2xl border p-2.5 sm:p-4 overflow-hidden relative transition-colors ${
            isBlueprint
              ? 'border-sky-300/25 bg-[#0A192F]/90 blueprint-grid'
              : 'border-neutral-200/80 bg-neutral-50/75 grid-pattern'
          }`}
        >
          {/* Ambient radial highlight */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background: `radial-gradient(circle at ${22 + activeLayerIndex * 18}% 48%, ${accent.hexLight}, transparent 58%)`,
            }}
          />

          <svg
            viewBox="0 0 960 440"
            className="w-full h-auto relative z-10 select-none"
            role="img"
            aria-label={`${project.title} system architecture`}
          >
            {renderArchitecture()}
          </svg>
        </motion.div>
      </div>

      {/* 4 Architectural Subsystem Tabs (Clean Selector without Flow Bars) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {project.lifecycle.map((layer, idx) => {
          const isActive = activeLayerIndex === idx
          const meta = getLayerMeta(project.diagramType, idx, readingMode)
          const title = isOverview && layer.overviewTitle ? layer.overviewTitle : layer.title

          return (
            <button
              key={layer.step}
              type="button"
              onClick={() => setActiveLayerIndex(idx)}
              style={
                isActive
                  ? {
                      borderColor: accent.hex,
                      backgroundColor: isBlueprint ? 'rgba(15, 37, 68, 0.92)' : '#FFFFFF',
                    }
                  : undefined
              }
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'shadow-sm'
                  : isBlueprint
                  ? 'border-sky-300/15 bg-[#0F2544]/50 hover:bg-[#0F2544]/80'
                  : 'border-neutral-200/80 bg-neutral-50/60 hover:bg-white'
              }`}
            >
              <span
                className="text-[10px] font-mono font-bold tracking-wider uppercase block"
                style={{ color: isActive ? accent.hex : isBlueprint ? '#7DD3FC' : '#71717A' }}
              >
                {meta.tag}
              </span>
              <span
                className={`text-xs font-semibold font-sans mt-1 block truncate ${
                  isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
                }`}
              >
                {title}
              </span>
            </button>
          )
        })}
      </div>

      {/* Structural Subsystem Inspector Card */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-3 transition-colors ${
          isBlueprint
            ? 'bg-[#0F2544]/75 border-sky-300/20'
            : 'bg-neutral-50/75 border-neutral-200/70'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded text-white"
              style={{ backgroundColor: accent.hex }}
            >
              {activeMeta.tag}
            </span>
            <h3
              className={`text-sm font-semibold font-sans ${
                isBlueprint ? 'text-[#F0F6FC]' : 'text-neutral-900'
              }`}
            >
              {isOverview && activeStep.overviewTitle ? activeStep.overviewTitle : activeStep.title}
            </h3>
          </div>

          <span
            className="text-xs font-medium px-2.5 py-0.5 rounded-full font-sans border"
            style={{
              color: isBlueprint ? '#F0F6FC' : accent.hex,
              borderColor: accent.hexBorder,
              backgroundColor: isBlueprint ? 'rgba(10, 25, 47, 0.7)' : '#FFFFFF',
            }}
          >
            {activeStep.tech}
          </span>
        </div>

        <p
          className={`text-sm font-sans leading-relaxed ${
            isBlueprint ? 'text-sky-100/85' : 'text-neutral-600'
          }`}
        >
          {isOverview && activeStep.overviewDescription
            ? activeStep.overviewDescription
            : activeStep.description}
        </p>

        {/* Structural Connections Strip */}
        <div
          className={`pt-3 border-t flex flex-wrap items-center gap-3 text-xs font-mono ${
            isBlueprint ? 'border-sky-300/15 text-sky-200/80' : 'border-neutral-200/70 text-neutral-500'
          }`}
        >
          <span>
            <strong className={isBlueprint ? 'text-sky-100' : 'text-neutral-700'}>Inputs:</strong>{' '}
            {activeMeta.receivesFrom}
          </span>
          <span style={{ color: accent.hex }}>→</span>
          <span>
            <strong className={isBlueprint ? 'text-sky-100' : 'text-neutral-700'}>Connects To:</strong>{' '}
            {activeMeta.connectsTo}
          </span>
        </div>
      </div>
    </div>
  )
}
