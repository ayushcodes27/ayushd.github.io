export type AccentKey = 'emerald' | 'violet' | 'sky' | 'amber' | 'indigo'

export interface AccentTheme {
  key: AccentKey
  name: string
  hex: string
  hexLight: string
  hexBorder: string
  rgb: [number, number, number]
  pillClass: string
  textClass: string
  borderActiveClass: string
  bgSoftClass: string
}

export const ACCENT_THEMES: Record<AccentKey, AccentTheme> = {
  emerald: {
    key: 'emerald',
    name: 'Emerald',
    hex: '#10B981',
    hexLight: 'rgba(16, 185, 129, 0.12)',
    hexBorder: 'rgba(16, 185, 129, 0.4)',
    rgb: [16, 185, 129],
    pillClass: 'bg-emerald-50 border-emerald-200/80 text-emerald-700',
    textClass: 'text-emerald-600',
    borderActiveClass: 'border-emerald-500 bg-emerald-50/40',
    bgSoftClass: 'bg-emerald-50/60',
  },
  violet: {
    key: 'violet',
    name: 'Violet',
    hex: '#8B5CF6',
    hexLight: 'rgba(139, 92, 246, 0.12)',
    hexBorder: 'rgba(139, 92, 246, 0.4)',
    rgb: [139, 92, 246],
    pillClass: 'bg-violet-50 border-violet-200/80 text-violet-700',
    textClass: 'text-violet-600',
    borderActiveClass: 'border-violet-500 bg-violet-50/40',
    bgSoftClass: 'bg-violet-50/60',
  },
  sky: {
    key: 'sky',
    name: 'Sky',
    hex: '#0EA5E9',
    hexLight: 'rgba(14, 165, 233, 0.12)',
    hexBorder: 'rgba(14, 165, 233, 0.4)',
    rgb: [14, 165, 233],
    pillClass: 'bg-sky-50 border-sky-200/80 text-sky-700',
    textClass: 'text-sky-600',
    borderActiveClass: 'border-sky-500 bg-sky-50/40',
    bgSoftClass: 'bg-sky-50/60',
  },
  amber: {
    key: 'amber',
    name: 'Amber',
    hex: '#F59E0B',
    hexLight: 'rgba(245, 158, 11, 0.12)',
    hexBorder: 'rgba(245, 158, 11, 0.4)',
    rgb: [245, 158, 11],
    pillClass: 'bg-amber-50 border-amber-200/80 text-amber-700',
    textClass: 'text-amber-600',
    borderActiveClass: 'border-amber-500 bg-amber-50/40',
    bgSoftClass: 'bg-amber-50/60',
  },
  indigo: {
    key: 'indigo',
    name: 'Indigo',
    hex: '#6366F1',
    hexLight: 'rgba(99, 102, 241, 0.12)',
    hexBorder: 'rgba(99, 102, 241, 0.4)',
    rgb: [99, 102, 241],
    pillClass: 'bg-indigo-50 border-indigo-200/80 text-indigo-700',
    textClass: 'text-indigo-600',
    borderActiveClass: 'border-indigo-500 bg-indigo-50/40',
    bgSoftClass: 'bg-indigo-50/60',
  },
}

export type SpecVisualType =
  | 'race-lock'
  | 'outbox-cdc'
  | 'balance-scale'
  | 'dual-vision'
  | 'cyclic-loop'
  | 'sha-guard'
  | 'stomp-fanout'
  | 'version-lock'
  | 'audio-wave'
  | 'loom-threads'
  | 'telemetry-bus'
  | 'xgboost-gate'
  | 'duckdb-vector'
  | 'dbt-star'
  | 'parquet-pack'

export type ReadingMode = 'overview' | 'technical'

export interface StageTiming {
  step: string
  label: string
  duration: string
  sharePct: number
}

export interface BeforeAfterMeta {
  beforeTitle: string
  beforeBadge: string
  afterTitle: string
  afterBadge: string
  overviewBeforeTitle?: string
  overviewBeforeBadge?: string
  overviewAfterTitle?: string
  overviewAfterBadge?: string
}

export interface Benchmark {
  label: string
  val: string
  detail?: string
}

export interface BenchmarkComparison {
  metric: string
  current: string
  currentPct: number
  baseline: string
  baselinePct: number
  note: string
}

export interface Tradeoff {
  decision: string
  alternative: string
  rationale: string
}

export interface LifecycleStep {
  step: string
  title: string
  description: string
  tech: string
  overviewTitle?: string
  overviewDescription?: string
}

export interface Challenge {
  title: string
  problem: string
  solution: string
}

export interface CaseStudyResult {
  value: string
  label: string
  detail?: string
  sparkline?: number[]
}

export interface EngineeringSpec {
  title: string
  subtitle?: string
  detail: string
  visualType?: SpecVisualType
  overviewTitle?: string
  overviewSubtitle?: string
  overviewDetail?: string
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  tagline: string
  summary: string
  plainSummary?: string
  technicalSummary?: string
  longDescription?: string
  category: string
  tag: string
  tags: string[]
  githubUrl: string
  demoUrl?: string
  yearStatus: string
  keyMetric: string
  corePattern: string
  accent: AccentKey

  // Plain-English & Overview Case Study Fields
  problemStatement?: string
  solutionStatement?: string
  overviewProblem?: string
  overviewSolution?: string
  beforeAfter: BeforeAfterMeta
  resultsMetrics?: CaseStudyResult[]
  engineeringSpecs?: EngineeringSpec[]
  stageTimings: StageTiming[]
  caseStudyConclusion?: string
  overviewConclusion?: string

  // 01 / Problem & Constraints
  problemContext: string
  constraints: string[]

  // 02 / Architecture & Lifecycle
  architectureSummary: string
  diagramType: 'ledgerflow' | 'docagent' | 'clinicflow' | 'sage' | 'aviate'
  lifecycle: LifecycleStep[]

  // 03 / Engineering Decisions & Trade-offs
  tradeoffs: Tradeoff[]

  // 04 / Benchmarks & Verification
  testSetup: string
  benchmarks: Benchmark[]
  benchmarkComparisons?: BenchmarkComparison[]
  verificationNote?: string

  // 05 / Challenges & "What Broke"
  challenges: Challenge[]
}

export type Project = ProjectItem

export const projects: ProjectItem[] = [
  {
    id: "01",
    slug: "ledgerflow",
    title: "LedgerFlow",
    tagline: "Event-driven financial ledger engine with zero double-spending and automated Saga compensations.",
    summary: "Event-driven financial ledger engine with zero double-spending and automated Saga compensations. Enforces strict ACID compliance across distributed bank partitions without database connection pool starvation.",
    longDescription: "Event-driven financial ledger engine with zero double-spending and automated Saga compensations. Enforces strict ACID compliance across distributed bank partitions without database connection pool starvation.",
    category: "Distributed Systems",
    tag: "FINTECH / BACKEND",
    tags: ["Java 21", "Spring Boot", "Kafka", "Redis"],
    githubUrl: "https://github.com/ayushcodes27/ledger-flow",
    demoUrl: "https://github.com/ayushcodes27/ledger-flow#benchmarks-and-load-testing",
    yearStatus: "Completed • 2026",
    keyMetric: "3,800 Tx/s Under Contention",
    corePattern: "Transactional Outbox + Saga",
    accent: "emerald",

    plainSummary: "A high-speed payment ledger built so money is never double-spent, double-charged, or lost—even during rush-hour traffic spikes or partner bank outages.",
    technicalSummary: "Event-driven financial ledger enforcing strict double-entry ACID accounting, Redis distributed locks, Outbox relay to Kafka, and automated Saga compensations at 3,800 Tx/s.",
    problemStatement: "High-concurrency transfers targeting the same wallet cause severe database row lock contention, connection pool exhaustion, and dual-write inconsistencies during network partitions.",
    solutionStatement: "Persists transactions alongside an Outbox record atomically in PostgreSQL, relays events via Kafka to a Saga consumer backed by Redis distributed locks and a Debit/Credit ledger.",
    overviewProblem: "When hundreds of people send or withdraw from the same digital wallet at the exact same second, ordinary databases freeze up or accidentally let the same dollar be spent twice. If a partner bank drops offline mid-transfer, funds can even get stuck in limbo.",
    overviewSolution: "Every transfer saves both the money move and a guaranteed receipt in one safe step, locks duplicate requests in ultra-fast memory, and automatically issues a clean refund if anything fails downstream.",
    beforeAfter: {
      beforeTitle: "Unchecked Row Locks & Dual-Write Split",
      beforeBadge: "Deadlocks above 1,200 RPS",
      afterTitle: "Atomic Outbox + Kafka + Redis Lock",
      afterBadge: "3,800 Tx/s • Zero Double-Spends",
      overviewBeforeTitle: "Clashing Requests & Lost Transfers",
      overviewBeforeBadge: "System freezes during rush hour",
      overviewAfterTitle: "Safe Receipt Queue & Auto-Refunds",
      overviewAfterBadge: "3,800 Transfers/sec • Zero Mistakes",
    },
    resultsMetrics: [
      { value: "3,800 Tx/s", label: "Peak Throughput", detail: "3.3x vs DB locks", sparkline: [18, 28, 35, 52, 68, 82, 91, 98] },
      { value: "< 0.8ms", label: "Lock Latency", detail: "In-memory Redis", sparkline: [88, 74, 58, 42, 30, 22, 16, 12] },
      { value: "0", label: "Double-Spending", detail: "2.2M verified Tx", sparkline: [10, 10, 10, 10, 10, 10, 10, 10] },
    ],
    engineeringSpecs: [
      {
        title: "Two-Tier Concurrency Control",
        subtitle: "Mutex races filtered in RAM",
        detail: "Redis distributed lock + idempotency checks stop duplicate nonces before PostgreSQL ledger mutations execute at 3,800 RPS.",
        overviewTitle: "Double-Spend Protection",
        overviewSubtitle: "Instant duplicate filtering",
        overviewDetail: "Even if a user taps Pay twice or a script hammers the same account, only the first valid request moves money—duplicates are safely blocked in under a millisecond.",
        visualType: "race-lock",
      },
      {
        title: "Outbox Relay & Saga Compensation",
        subtitle: "Reliable Postgres → Kafka publish",
        detail: "Transactions and outbox rows commit atomically; the relay worker publishes to Kafka and the Saga consumer compensates if a bank leg fails.",
        overviewTitle: "Unbreakable Transfer Queue",
        overviewSubtitle: "Guaranteed delivery or auto-refund",
        overviewDetail: "Money updates and notification messages are saved together like a sealed envelope, so a sudden network crash can never drop a transfer or leave accounts half-updated.",
        visualType: "outbox-cdc",
      },
      {
        title: "Append-Only Double-Entry Ledger",
        subtitle: "Zero write-skew equilibrium",
        detail: "Strict DEBIT/CREDIT journal records in PostgreSQL Ledger maintain complete mathematical auditability without mutating balance fields in place.",
        overviewTitle: "Bank-Grade Audit Trail",
        overviewSubtitle: "Every cent balanced automatically",
        overviewDetail: "Instead of overwriting a single number, every transfer logs matching debit and credit receipts—just like formal accounting—so auditors can verify every cent.",
        visualType: "balance-scale",
      },
    ],
    stageTimings: [
      { step: "01", label: "API + Outbox", duration: "1.1ms", sharePct: 30 },
      { step: "02", label: "Relay + Kafka", duration: "1.2ms", sharePct: 26 },
      { step: "03", label: "Saga + Redis", duration: "0.8ms", sharePct: 20 },
      { step: "04", label: "Debit/Credit DB", duration: "1.0ms", sharePct: 24 },
    ],
    caseStudyConclusion: "Designing LedgerFlow demonstrated how to handle high-concurrency financial operations without sacrificing throughput. Pairing an atomic Outbox table with a Kafka Saga consumer and Redis locks kept database connection holds tiny while guaranteeing zero lost funds.",
    overviewConclusion: "Building LedgerFlow reinforced that reliability in financial products comes from planning for failure upfront. Separating the fast check-in desk from background bank settlements lets thousands of transfers clear smoothly per second with complete accuracy.",

    problemContext: "Distributed payment systems that mutate account balance rows directly under concurrent traffic suffer from lock contention, deadlocks, and dual-write failures (e.g. database commits balance changes but Kafka publisher crashes, creating orphaned balance state). Traditional pessimistic row locking stalls database connection pools above 1,200 RPS.",
    constraints: [
      "Zero double-spending guarantee under 3,000+ concurrent payment requests targeting the same wallet.",
      "Zero dual-write inconsistency: all ledger balance entries and external event dispatches must commit atomically.",
      "Sub-millisecond lock acquisition latency (p99 < 0.8ms) with automated idempotent compensation rollbacks on downstream failure.",
    ],

    architectureSummary: "Distributed Saga Engine with Transactional Outbox Pattern & Two-Tier Concurrency Control",
    diagramType: "ledgerflow",
    lifecycle: [
      {
        step: "01",
        title: "Spring Boot API & Outbox Write",
        overviewTitle: "1. Receive Request & Save Receipt",
        description: "Client sends REST/JSON transfer; Spring Boot API commits the transaction and pending Outbox event together atomically in PostgreSQL.",
        overviewDescription: "When a user initiates a transfer, the server writes both the payment record and an outgoing receipt note in one unbreakable save step.",
        tech: "Spring Boot + Postgres Outbox",
      },
      {
        step: "02",
        title: "Outbox Relay & Apache Kafka",
        overviewTitle: "2. Reliable Message Relay",
        description: "Outbox Relay Worker polls pending PostgreSQL outbox events and publishes them reliably into partitioned Apache Kafka topics.",
        overviewDescription: "A dedicated background worker picks up queued receipts and reliably forwards them onto the messaging highway without ever losing one.",
        tech: "Outbox Relay + Kafka",
      },
      {
        step: "03",
        title: "Saga Consumer & Redis Lock",
        overviewTitle: "3. Duplicate Check & Safe Lock",
        description: "Saga Consumer acquires Redis distributed locks and verifies idempotency keys to reject duplicate replays before ledger updates.",
        overviewDescription: "Before touching any wallet, a high-speed memory gate checks whether this exact payment was already processed to stop double charges.",
        tech: "Saga Engine + Redis",
      },
      {
        step: "04",
        title: "PostgreSQL Debit/Credit Ledger",
        overviewTitle: "4. Finalize Double-Entry Ledger",
        description: "Writes immutable DEBIT and CREDIT journal rows to the PostgreSQL Ledger, or triggers compensating Saga refunds if a leg fails.",
        overviewDescription: "Matching debit and credit entries are permanently recorded—or automatically reversed cleanly if a downstream bank fails.",
        tech: "PostgreSQL Ledger",
      },
    ],

    tradeoffs: [
      {
        decision: "Transactional Outbox Pattern via Postgres + Kafka CDC",
        alternative: "Dual writes (DB commit + Kafka producer direct call)",
        rationale: "Eliminates distributed 2PC overhead and prevents split-brain anomalies where balance updates in PostgreSQL succeed but network crashes kill the Kafka event.",
      },
      {
        decision: "Redisson Distributed Locks ahead of DB Transactions",
        alternative: "Pessimistic row locking (SELECT FOR UPDATE)",
        rationale: "Pessimistic locks hold physical database connections open during network I/O, exhausting connection pools at 1,500 RPS. Redis resolves mutexes in sub-millisecond RAM.",
      },
      {
        decision: "Append-Only Double-Entry Accounting (DEBIT/CREDIT)",
        alternative: "In-place user balance row mutation (UPDATE accounts SET balance = ...)",
        rationale: "In-place mutations destroy mathematical audit trails and invite write-skew anomalies. Balances are derived aggregates of immutable ledger entries.",
      },
    ],

    testSetup: "Simulated high-contention concurrent traffic using a distributed k6 load testing suite with 500 virtual users targeting the same 5 hot-account wallets over 10 minutes.",
    benchmarks: [
      { label: "Throughput Under Contention", val: "3,800 Tx/s", detail: "500 concurrent VUs on hot accounts" },
      { label: "Double-Spending Incidents", val: "0 (100% Guarantee)", detail: "Zero balance discrepancies detected" },
      { label: "Lock Acquire Latency", val: "< 0.8ms p99", detail: "In-memory Redisson Redis cluster" },
      { label: "Compensating Saga Latency", val: "42ms p95", detail: "Automated rollback completion" },
    ],
    benchmarkComparisons: [
      {
        metric: "Throughput (Hot Wallet Contention)",
        current: "3,800 Tx/s",
        currentPct: 95,
        baseline: "1,150 Tx/s (Pessimistic DB Locks)",
        baselinePct: 29,
        note: "3.3x throughput increase under high-concurrency wallet mutation.",
      },
      {
        metric: "Lock Acquisition Delay (p99)",
        current: "0.78ms (Redis Mutex)",
        currentPct: 92,
        baseline: "18.4ms (Postgres Row Lock)",
        baselinePct: 18,
        note: "95.7% latency reduction via in-memory distributed locks.",
      },
      {
        metric: "Dual-Write Inconsistency Rate",
        current: "0.0% (ACID Outbox)",
        currentPct: 100,
        baseline: "4.2% (Direct Kafka Calls)",
        baselinePct: 15,
        note: "100% elimination of orphaned ledger entries on network failure.",
      },
    ],
    verificationNote: "Zero double-spending and zero ledger imbalance validated across 2.2M simulated financial transactions under contention.",

    challenges: [
      {
        title: "Database Connection Pool Exhaustion Under Contention",
        problem: "Initial benchmarks showed HikariCP connection pool starvation at 2,000 RPS because database transactions were held open while waiting for external partner bank API responses.",
        solution: "Decoupled external network calls from the local DB transaction scope using the Transactional Outbox pattern, reducing DB connection hold duration from 140ms down to 1.8ms.",
      },
      {
        title: "Outbox Table Deadlocks with Concurrent Worker Relays",
        problem: "Multiple polling relay threads experienced lock deadlocks when selecting and deleting processed outbox events simultaneously under high load.",
        solution: "Switched to Postgres SELECT ... FOR UPDATE SKIP LOCKED and adopted Debezium log-based CDC from the Postgres WAL, completely eliminating polling lock contention.",
      },
    ],
  },
  {
    id: "02",
    slug: "docagent",
    title: "DocAgent",
    tagline: "Autonomous multi-agent invoice processing pipeline with dual-reader verification and deterministic math guards.",
    summary: "Autonomous multi-agent invoice processing pipeline with dual-reader verification and deterministic math guards. Eliminates hallucinated disbursements through self-correcting validation loops and SHA-256 audit trails.",
    longDescription: "Autonomous multi-agent invoice processing pipeline with dual-reader verification and deterministic math guards. Eliminates hallucinated disbursements through self-correcting validation loops and SHA-256 audit trails.",
    category: "AI",
    tag: "AGENTIC AI",
    tags: ["Python", "LangGraph", "FastAPI", "Gemini"],
    githubUrl: "https://github.com/ayushcodes27/doc-agent",
    demoUrl: "https://github.com/ayushcodes27/doc-agent#demo",
    yearStatus: "Completed • 2026",
    keyMetric: "99.2% Line-Item Accuracy",
    corePattern: "Dual-Reader LLM + Cyclic State Graph",
    accent: "violet",

    plainSummary: "An autonomous AI invoice pipeline that reads messy multi-currency bills, blocks duplicate uploads at $0 cost, and double-checks every math rule before approving payment.",
    technicalSummary: "FastAPI + LangGraph StateGraph orchestrating pre-LLM SHA-256 gating, Gemini/GPT dual-observer consensus, Z-score forensic checks, 9 deterministic rules, and hash-chained Postgres audit logs.",
    problemStatement: "Traditional OCR breaks on borderless tables and multi-currency formats, while single LLMs hallucinate arithmetic totals and lack forensic duplicate or fraud checks.",
    solutionStatement: "Routes FastAPI uploads through a LangGraph StateGraph with pre-LLM SHA-256 deduplication, dual-observer extraction (Gemini + GPT-4o-mini), Z-score forensics, and human-in-the-loop checkpoints.",
    overviewProblem: "Finance teams waste hours manually typing messy supplier invoices. Standard scanning tools trip over foreign layouts, and single AI tools occasionally misread a tax digit or process the same invoice twice.",
    overviewSolution: "Automatically catches duplicate bills before spending any AI budget, uses two independent AI readers plus forensic fraud checks to verify every line item, and pauses for quick human approval only when something looks off.",
    beforeAfter: {
      beforeTitle: "Fragile OCR & Hallucinated Totals",
      beforeBadge: "7.8% Math Discrepancy",
      afterTitle: "Pre-LLM Hash + Dual Observer + Rules",
      afterBadge: "99.2% Accuracy • 0 Math Errors",
      overviewBeforeTitle: "Slow Manual Review & Scanning Errors",
      overviewBeforeBadge: "Duplicates & misread tax totals",
      overviewAfterTitle: "Two-AI Verification & Instant Checks",
      overviewAfterBadge: "99.2% Accurate • $0 Duplicate Waste",
    },
    resultsMetrics: [
      { value: "99.2%", label: "Extraction Accuracy", detail: "1,200 receipts tested", sparkline: [62, 70, 78, 84, 91, 95, 98, 99] },
      { value: "2.4s", label: "Processing Speed", detail: "69% faster parallel", sparkline: [90, 78, 62, 48, 38, 32, 29, 28] },
      { value: "0", label: "Math Errors", detail: "Zero unflagged drift", sparkline: [12, 12, 12, 12, 12, 12, 12, 12] },
    ],
    engineeringSpecs: [
      {
        title: "Dual-Observer Vision Consensus",
        subtitle: "Gemini + GPT-4o-mini failover",
        detail: "Primary Gemini Observer A extracts schema & tampering signals while GPT-4o-mini Observer B provides independent cross-verification and failover.",
        overviewTitle: "Two Independent AI Readers",
        overviewSubtitle: "Built-in cross-checking",
        overviewDetail: "Just like having two accountants review a bill, two separate AI models read every invoice and compare notes—cutting down single-model mistakes dramatically.",
        visualType: "dual-vision",
      },
      {
        title: "Cyclic Self-Correction & Risk Scoring",
        subtitle: "LangGraph StateGraph (2 retries)",
        detail: "LangGraph loops failed mathematical or Z-score forensic assertions back on the mismatched field (up to 2 retries) or pauses at a HITL checkpoint.",
        overviewTitle: "Self-Correcting Verification Loop",
        overviewSubtitle: "Automatic math & anomaly checks",
        overviewDetail: "If tax or subtotals fail a rule—or look unusually inflated compared to past vendor bills—the pipeline automatically re-checks that exact number or flags it for review.",
        visualType: "cyclic-loop",
      },
      {
        title: "Pre-LLM SHA-256 Gate & Audit Chain",
        subtitle: "$0 dupes + 9 strict rules",
        detail: "In-memory SHA-256 gate drops duplicate PDFs before LLM invocation; verified payouts hash-chain into PostgreSQL alongside 9 rule checks.",
        overviewTitle: "Zero Duplicate Cost & Tamper Log",
        overviewSubtitle: "Instant duplicate detection",
        overviewDetail: "Identical invoices are caught in memory before any AI runs (saving API cost), and approved bills are locked into a tamper-evident audit history.",
        visualType: "sha-guard",
      },
    ],
    stageTimings: [
      { step: "01", label: "FastAPI + Gate", duration: "0.2s", sharePct: 12 },
      { step: "02", label: "LangGraph", duration: "0.3s", sharePct: 16 },
      { step: "03", label: "Obs A/B + Risk", duration: "1.6s", sharePct: 54 },
      { step: "04", label: "Audit Persist", duration: "0.3s", sharePct: 18 },
    ],
    caseStudyConclusion: "Building DocAgent taught me that for mission-critical business workflows, generative AI works best when paired with deterministic code guardrails. Pre-LLM SHA-256 gating, dual-observer consensus, Z-score forensics, and strict Python math checks create a pipeline finance teams can genuinely trust.",
    overviewConclusion: "DocAgent shows how AI can speed up back-office finance without giving up control. Combining automatic duplicate detection, strict calculator checks, and human review on flagged bills keeps accounts payable fast and mistake-free.",

    problemContext: "Traditional OCR engines fail when processing varied, unstructured international invoices with skewed scans, multi-line items, and multi-currency tax splits. Pure LLM extraction pipelines frequently hallucinate totals, invent tax items, or fail basic ledger balance equations.",
    constraints: [
      "99%+ extraction precision on nested line items, tax breakdowns, and vendor metadata.",
      "Deterministic math verification: zero human intervention required if all 9 compliance rules pass.",
      "Cryptographic tamper evidence: every approved invoice must be recorded in an immutable SHA-256 audit chain.",
    ],

    architectureSummary: "LangGraph Cyclic State Machine with Dual-Reader Verification & Cryptographic Ledger",
    diagramType: "docagent",
    lifecycle: [
      {
        step: "01",
        title: "Streamlit / ERP → FastAPI Gateway",
        overviewTitle: "1. Upload Invoice via Portal or API",
        description: "Streamlit UI or external ERP webhooks hit FastAPI async endpoints (/process, /resume), normalizing uploads and initializing workflow state.",
        overviewDescription: "Invoices arrive from either a clean web review dashboard or directly from the company's existing accounting software.",
        tech: "Streamlit + FastAPI",
      },
      {
        step: "02",
        title: "LangGraph StateGraph Orchestrator",
        overviewTitle: "2. Automated Workflow Coordinator",
        description: "Coordinates Pre-LLM SHA-256 gating ($0 duplicate cost), self-correction loops (2 retries), 9 business rules, 2-pillar risk scoring, and HITL checkpoints.",
        overviewDescription: "A smart coordinator steers each invoice—blocking duplicate submissions instantly and routing tricky cases for extra checks or human sign-off.",
        tech: "LangGraph StateGraph",
      },
      {
        step: "03",
        title: "Dual-Observer Vision & Forensics",
        overviewTitle: "3. Dual AI Reading & Fraud Check",
        description: "Gemini Multimodal Vision (Obs A) cross-verifies against GPT-4o-mini (Obs B failover) while Z-score forensics inspect spend outliers and structuring.",
        overviewDescription: "Two separate AI models read every detail, while statistical checks spot unusual pricing spikes, round-number red flags, or tampering.",
        tech: "Gemini + GPT-4o-mini + Forensics",
      },
      {
        step: "04",
        title: "SHA-256 Cache & Audit Postgres",
        overviewTitle: "4. Save Verified Record & Audit Log",
        description: "Pre-LLM deduplication registry stores SHA-256 hashes in memory while approved invoices and hash-chained audit trails persist in PostgreSQL.",
        overviewDescription: "Verified invoices are permanently recorded with a tamper-proof history so finance auditors can trace every approved payment.",
        tech: "SHA-256 Gate + PostgreSQL",
      },
    ],

    tradeoffs: [
      {
        decision: "Parallel Dual-Reader Multimodal Vision (Gemini + GPT)",
        alternative: "Traditional OCR (Tesseract / AWS Textract) + Regex",
        rationale: "Traditional OCR fails on borderless tables and complex nested line-item descriptions. Vision LLMs extract structured JSON directly with 99.2% schema adherence.",
      },
      {
        decision: "LangGraph Cyclic State Machine with Feedback Loops",
        alternative: "Rigid sequential LLM pipeline (Linear Chain)",
        rationale: "When mathematical assertions fail, LangGraph loops back with targeted corrective prompts on the erroneous field rather than rejecting and re-extracting the entire document.",
      },
      {
        decision: "Hard Deterministic Python Math Guards",
        alternative: "Prompting the LLM to 'verify and approve the totals'",
        rationale: "LLMs cannot perform reliable precision arithmetic. Offloading all tax and sum calculations to deterministic Python code guards 100% eliminates false disbursements.",
      },
    ],

    testSetup: "Evaluated against a benchmark dataset of 1,200 real-world international invoices featuring skewed scans, multi-currency VAT, and noisy multi-page receipts.",
    benchmarks: [
      { label: "End-to-End Extraction", val: "2.4s / invoice", detail: "Parallel vision inference" },
      { label: "Line Item Precision", val: "99.2%", detail: "Schema adherence rate" },
      { label: "Automated Compliance", val: "9 Strict Rules", detail: "Tax, subtotal, PO, vendor checks" },
      { label: "Zero Discrepancy Rate", val: "100%", detail: "Zero unflagged arithmetic errors" },
    ],
    benchmarkComparisons: [
      {
        metric: "Line-Item Extraction Accuracy",
        current: "99.2% (Dual-Reader)",
        currentPct: 99,
        baseline: "81.4% (Single OCR + LLM)",
        baselinePct: 45,
        note: "17.8% higher accuracy across complex multi-page tables.",
      },
      {
        metric: "Arithmetic Hallucination Rate",
        current: "0.0% (Python Math Guard)",
        currentPct: 100,
        baseline: "7.8% (LLM Self-Validation)",
        baselinePct: 20,
        note: "Zero unflagged math discrepancies across 1,200 test invoices.",
      },
      {
        metric: "End-to-End Ingestion Latency",
        current: "2.4s (Parallel Vision)",
        currentPct: 88,
        baseline: "7.9s (Sequential Chain)",
        baselinePct: 30,
        note: "69% faster via parallel Gemini 2.5 Flash + GPT-4o-mini parsing.",
      },
    ],
    verificationNote: "Zero false disbursements across 1,200 benchmark test invoices with 100% mathematical audit adherence.",

    challenges: [
      {
        title: "Rounding Precision Drifts on Multi-Currency VAT",
        problem: "Invoices with itemized line tax rates caused cumulative fractional-cent discrepancies (e.g. $104.22 vs $104.23 total), tripping deterministic validation assertions.",
        solution: "Implemented localized Banker's Rounding (IEEE 754 half-to-even) with a configurable ±$0.01 currency rounding adjustment tolerance guard in the state machine.",
      },
      {
        title: "Context Window Inflation on Long Multi-Page Invoices",
        problem: "10+ page utility bills bloated token counts and caused latency to degrade from 2.4s to 14.8s per document.",
        solution: "Engineered an adaptive chunker that processes pages in parallel and merges intermediate line-item tables before triggering the final consensus validator.",
      },
    ],
  },
  {
    id: "03",
    slug: "clinicflow",
    title: "ClinicFlow",
    tagline: "Real-time clinic queue orchestration with STOMP WebSockets and optimistic concurrency control.",
    summary: "Real-time clinic queue orchestration with STOMP WebSockets and optimistic concurrency control. Synchronizes patient calling across consultation rooms and reception dashboards in under 45ms with zero booking collisions.",
    longDescription: "Real-time clinic queue orchestration with STOMP WebSockets and optimistic concurrency control. Synchronizes patient calling across consultation rooms and reception dashboards in under 45ms with zero booking collisions.",
    category: "Full Stack",
    tag: "FULL STACK",
    tags: ["Spring Boot", "WebSocket", "React", "Postgres"],
    githubUrl: "https://github.com/ayushcodes27/clinic-flow",
    demoUrl: "https://clinicflow-live.vercel.app",
    yearStatus: "Completed • 2026",
    keyMetric: "< 45ms WebSocket Sync",
    corePattern: "Bidirectional STOMP + Optimistic Concurrency",
    accent: "sky",

    plainSummary: "A real-time clinic queue system that keeps doctor consoles, reception desks, and waiting-room screens updated within milliseconds—with zero double bookings.",
    technicalSummary: "Spring Boot JWT/RBAC gateway driving a Workflow/FSM Orchestration Engine backed by Redis locks, PostgreSQL optimistic locking, STOMP WebSockets, and ShedLock no-show sweeps.",
    problemStatement: "Outpatient clinics suffer from stale display queues and appointment collisions when multiple staff members call or book the same patient simultaneously over HTTP polling.",
    solutionStatement: "Routes React/SPA actions through a JWT-secured Spring Boot Gateway into a Queue FSM & Optimistic Locking engine paired with Redis, Postgres, STOMP live broadcasts, and ShedLock sweeps.",
    overviewProblem: "Busy clinics often end up with crowded waiting rooms where two receptionists accidentally book the same slot, or TV monitors lag behind while doctors wait on missing no-show patients.",
    overviewSolution: "Connects doctors, receptionists, and lobby screens live in real time, estimates wait times automatically, clears missed appointments behind the scenes, and stops overlapping bookings cold.",
    beforeAfter: {
      beforeTitle: "Polling Storm & Slot Collisions",
      beforeBadge: "1,420ms Lag • 48% CPU",
      afterTitle: "Orchestration Engine + STOMP Live",
      afterBadge: "34ms Sync • 0 Collisions",
      overviewBeforeTitle: "Laggy Displays & Double-Booked Slots",
      overviewBeforeBadge: "Manual refreshes & waiting confusion",
      overviewAfterTitle: "Live Room Sync & Auto Wait Estimates",
      overviewAfterBadge: "Instant updates • 0 booking clashes",
    },
    resultsMetrics: [
      { value: "< 45ms", label: "Sync Latency", detail: "Sub-50ms SLA", sparkline: [92, 80, 66, 48, 34, 24, 18, 14] },
      { value: "-78%", label: "Server CPU Load", detail: "Persistent sockets", sparkline: [85, 72, 58, 44, 32, 26, 20, 18] },
      { value: "0", label: "Booking Collisions", detail: "Optimistic @Version", sparkline: [12, 12, 12, 12, 12, 12, 12, 12] },
    ],
    engineeringSpecs: [
      {
        title: "WebSocket STOMP & Notifications",
        subtitle: "Instant delta fan-out",
        detail: "Spring STOMP broker pushes live Queue FSM transitions to 1,000+ waiting screens and triggers patient notifications in 34ms.",
        overviewTitle: "Instant Screen & Patient Alerts",
        overviewSubtitle: "Under 45ms live sync",
        overviewDetail: "The moment a doctor calls the next patient, lobby TVs, reception desks, and notification alerts update together without anyone hitting refresh.",
        visualType: "stomp-fanout",
      },
      {
        title: "Redis Locks + JPA @Version Control",
        subtitle: "Zero-collision scheduling",
        detail: "Coordinates Redis lock coordination and PostgreSQL optimistic versioning inside the Workflow Runner so concurrent slot bookings never collide.",
        overviewTitle: "Zero Double-Booking Guarantee",
        overviewSubtitle: "Conflict-proof slot reservations",
        overviewDetail: "If two receptionists click the exact same appointment time together, one succeeds cleanly and the other gets an instant notice before any clash happens.",
        visualType: "version-lock",
      },
      {
        title: "ShedLock No-Show Sweep & ETA",
        subtitle: "Automated queue hygiene",
        detail: "Cluster-safe ShedLock monitor automatically sweeps timed-out no-shows and recalculates live per-patient ETA metrics.",
        overviewTitle: "Live Wait Times & No-Show Cleanup",
        overviewSubtitle: "Smoother patient throughput",
        overviewDetail: "Automatically predicts remaining wait times for arriving patients and clears missed slots across clinic servers so queues keep moving.",
        visualType: "audio-wave",
      },
    ],
    stageTimings: [
      { step: "01", label: "SPA + JWT Gate", duration: "6ms", sharePct: 18 },
      { step: "02", label: "FSM + ETA", duration: "5ms", sharePct: 16 },
      { step: "03", label: "Redis + PG", duration: "9ms", sharePct: 26 },
      { step: "04", label: "STOMP + Sweep", duration: "14ms", sharePct: 40 },
    ],
    caseStudyConclusion: "ClinicFlow was built to solve a stressful real-world problem: hospital waiting room friction. Unifying JWT role security, FSM orchestration, ShedLock background sweeps, and STOMP WebSockets eliminates stale lobbies while staying collision-free.",
    overviewConclusion: "ClinicFlow turns chaotic waiting rooms into a calm, predictable experience. Doctors spend less time waiting on empty rooms, staff never double-book slots, and patients always see accurate live wait times.",

    problemContext: "High-traffic outpatient clinics experience severe operational friction when multiple receptionists and doctors attempt to book or call the same patient simultaneously. HTTP polling dashboards cause CPU spikes and stale display queues.",
    constraints: [
      "Sub-50ms queue state broadcast to all waiting room displays and doctor workstations.",
      "Zero double-booking collisions under concurrent appointment reservation attempts.",
      "Role-based access control across 4 distinct portals (Doctor, Receptionist, Patient, Admin) on stateless JWTs.",
    ],

    architectureSummary: "Real-Time STOMP WebSocket & Conflict-Free Queue Architecture",
    diagramType: "clinicflow",
    lifecycle: [
      {
        step: "01",
        title: "React SPA & Spring Boot Gateway",
        overviewTitle: "1. Staff Check-In & Security Gate",
        description: "React/Vite SPA and Swagger REST clients connect through the Spring Boot Gateway enforcing stateless JWT, RBAC across 4 portals, and CORS.",
        overviewDescription: "Doctors, receptionists, and patients open tailored dashboards protected by role-based sign-in checks.",
        tech: "React SPA + JWT Gateway",
      },
      {
        step: "02",
        title: "Orchestration Engine (FSM & ETA)",
        overviewTitle: "2. Smart Queue & Wait-Time Engine",
        description: "Core Workflow Runner drives the Queue Finite State Machine, Dynamic Slot Generator, Optimistic Locking, and real-time ETA Engine.",
        overviewDescription: "The scheduling brain manages who is next, generates open time slots, and keeps estimated wait times up to date.",
        tech: "Spring Orchestration Engine",
      },
      {
        step: "03",
        title: "Redis Cache & PostgreSQL Persistence",
        overviewTitle: "3. Conflict-Free Scheduling Storage",
        description: "Acquires short-lived Redis coordination locks and persists versioned queue & appointment states atomically in PostgreSQL.",
        overviewDescription: "Rapid checks prevent two people from claiming the same appointment slot while safely saving every clinic record.",
        tech: "Redis + PostgreSQL",
      },
      {
        step: "04",
        title: "STOMP Live Broadcast & ShedLock Sweep",
        overviewTitle: "4. Live Screens & No-Show Cleanup",
        description: "Dispatches sub-45ms STOMP WebSocket updates and notification alerts while ShedLock periodically sweeps missed no-shows.",
        overviewDescription: "Pushes live updates onto waiting room TVs, sends notifications, and automatically frees up abandoned appointment slots.",
        tech: "STOMP WS + ShedLock",
      },
    ],

    tradeoffs: [
      {
        decision: "Bidirectional STOMP over WebSockets",
        alternative: "HTTP Short/Long Polling",
        rationale: "Eliminates thousands of wasteful HTTP polling requests from open reception dashboards, reducing server CPU utilization by 78% and network bandwidth by 85%.",
      },
      {
        decision: "JPA @Version Optimistic Locking",
        alternative: "Distributed Redis Mutex",
        rationale: "Since concurrent collisions on the exact same patient or slot are low-frequency exceptions, optimistic locking avoids distributed lock management overhead and deadlocks.",
      },
      {
        decision: "Client-Side Tone Synthesizer (Web Audio API)",
        alternative: "Streaming heavy MP3 chime audio files from backend",
        rationale: "Generates instant zero-latency acoustic chimes directly on the client when patient numbers advance, eliminating 200ms+ audio load lag.",
      },
    ],

    testSetup: "Tested with 1,000 active concurrent WebSocket subscriptions across simulated mobile devices and digital signage screens simulating peak hospital rush hour.",
    benchmarks: [
      { label: "Broadcast Latency", val: "< 45ms to all displays", detail: "Sub-50ms SLA met" },
      { label: "Booking Collisions", val: "0 (Optimistic @Version)", detail: "Zero concurrent race hazards" },
      { label: "Concurrent Connections", val: "1,000+ Subs", detail: "Stable WebSocket connections" },
      { label: "Server CPU Reduction", val: "-78% vs Polling", detail: "Measured against REST polling" },
    ],
    benchmarkComparisons: [
      {
        metric: "Waiting Room Sync Latency",
        current: "34ms (STOMP WebSocket)",
        currentPct: 95,
        baseline: "1,420ms (HTTP Short Polling)",
        baselinePct: 15,
        note: "37x faster queue state broadcast to clinic signage screens.",
      },
      {
        metric: "Server CPU Load Under 1,000 Clients",
        current: "6.2% CPU",
        currentPct: 90,
        baseline: "48.5% CPU (REST Polling)",
        baselinePct: 25,
        note: "78% reduction in server CPU utilization via persistent sockets.",
      },
      {
        metric: "Concurrent Booking Collision Rate",
        current: "0.0% (Optimistic @Version)",
        currentPct: 100,
        baseline: "5.1% (Unchecked Writes)",
        baselinePct: 22,
        note: "Zero race condition conflicts across concurrent appointments.",
      },
    ],
    verificationNote: "Verified sub-45ms broadcast latency with 100% delivery rate across 1,000 concurrent client nodes.",

    challenges: [
      {
        title: "WebSocket Reconnection Storms on Network Drops",
        problem: "When clinical Wi-Fi flickered, hundreds of digital display terminals attempted simultaneous reconnections, overwhelming the WebSocket handshake thread pool.",
        solution: "Implemented client-side exponential backoff with full jitter (Decorrelated Jitter algorithm) and persistent offline queue cache.",
      },
      {
        title: "Spring Session Memory Leaks from Stale Channels",
        problem: "Browsers put into background tabs failed to send STOMP disconnect frames, causing abandoned sessions to retain server heap memory.",
        solution: "Configured heartbeat pings (10s interval) with an eviction reaper that terminates unresponsive sockets after 3 missed heartbeats.",
      },
    ],
  },
  {
    id: "04",
    slug: "sage",
    title: "SAGE",
    tagline: "High-throughput reverse proxy mitigating bot attacks via Project Loom virtual threads and ML analysis.",
    summary: "High-throughput reverse proxy mitigating bot attacks via Project Loom virtual threads and ML analysis. Decouples fast-path traffic protection from behavioral model inference to process 4,200 req/s with sub-millisecond p99 latency.",
    longDescription: "High-throughput reverse proxy mitigating bot attacks via Project Loom virtual threads and ML analysis. Decouples fast-path traffic protection from behavioral model inference to process 4,200 req/s with sub-millisecond p99 latency.",
    category: "Distributed Systems",
    tag: "DISTRIBUTED SYSTEMS",
    tags: ["Java 21", "Kafka", "Redis", "XGBoost"],
    githubUrl: "https://github.com/ayushcodes27/sage-engine",
    demoUrl: "https://github.com/ayushcodes27/sage-engine#load-test-demo",
    yearStatus: "Completed • 2026",
    keyMetric: "p99 < 0.45ms Latency",
    corePattern: "Two-Tier Decoupled Reverse Proxy + ML",
    accent: "amber",

    plainSummary: "A fast, intelligent security shield that stops automated bots and price scrapers in under half a millisecond—so real shoppers never feel a slowdown or see annoying captchas.",
    technicalSummary: "Two-tier anti-bot gateway: Spring Boot + Java 21 Loom Tier 1 fast-path (Redis Lua token bucket + 5m ban cache) decoupled from FastAPI XGBoost scoring, Kafka telemetry, and Grafana.",
    problemStatement: "Sophisticated scrapers bypass basic IP blocks using residential proxies, while running heavy inline ML inference inside web proxies kills traffic throughput.",
    solutionStatement: "Splits Tier 1 Java 21 Loom reverse proxy (forwarding clean shoppers in 0.42ms and enforcing a Redis fast-path ban list) from asynchronous Tier 2 FastAPI XGBoost scoring, Kafka logs, and Grafana metrics.",
    overviewProblem: "Automated scraper bots disguise themselves like real shoppers to steal pricing data and overload online stores. Older security filters either fail to catch them or run heavy checks that slow down checkout for real paying customers.",
    overviewSolution: "Uses a two-lane doorway: genuine customers breeze through at full speed, while a quiet background AI studies suspicious traffic patterns and blocks repeat scrapers automatically.",
    beforeAfter: {
      beforeTitle: "Inline ML Stalls & Proxy Bypass",
      beforeBadge: "28.6ms GC Pauses",
      afterTitle: "Tier 1 Loom Gateway + Tier 2 XGBoost",
      afterBadge: "0.42ms p99 • 98.4% ROC-AUC",
      overviewBeforeTitle: "Slow Page Loads & Aggressive Captchas",
      overviewBeforeBadge: "Real shoppers blocked by mistake",
      overviewAfterTitle: "Fast Human Lane + Quiet Bot Shield",
      overviewAfterBadge: "98.4% Bot Accuracy • Zero Captcha Drag",
    },
    resultsMetrics: [
      { value: "0.42ms", label: "Gateway p99", detail: "Sub-ms fast-path", sparkline: [90, 74, 52, 36, 22, 16, 12, 10] },
      { value: "98.4%", label: "Detection Accuracy", detail: "XGBoost flags bots", sparkline: [58, 66, 74, 82, 88, 94, 97, 98] },
      { value: "< 0.12%", label: "False Positives", detail: "Zero user friction", sparkline: [32, 24, 18, 14, 10, 8, 6, 5] },
    ],
    engineeringSpecs: [
      {
        title: "Tier 1 Spring Boot + Loom Gateway",
        subtitle: "0.42ms fast-path & ban list",
        detail: "Java 21 virtual threads run atomic Redis 7 Lua token-bucket checks and fast-path ban lookups before forwarding clean traffic to upstream APIs.",
        overviewTitle: "Instant Front-Door Screening",
        overviewSubtitle: "Zero lag for real visitors",
        overviewDetail: "Real browsers and mobile apps pass through a streamlined front gate in less than half a millisecond with zero noticeable delay.",
        visualType: "loom-threads",
      },
      {
        title: "Tier 2 XGBoost & 5-Min Redis Cache",
        subtitle: "Prod 7-Feat + Shadow 8-Feat",
        detail: "FastAPI ML service extracts Redis sliding-window telemetry, scores sessions with XGBoost (Prod + Shadow models), and caches bot probabilities.",
        overviewTitle: "Smart Behavioral Bot Detector",
        overviewSubtitle: "Spots disguised scrapers quickly",
        overviewDetail: "Behind the scenes, an AI detector looks at browsing rhythm and speed anomalies to identify headless bots and cache their temporary block score.",
        visualType: "xgboost-gate",
      },
      {
        title: "Kafka Telemetry & Grafana Metrics",
        subtitle: "Async audit log + Prometheus",
        detail: "Gateway streams async audit events into Apache Kafka while inference latency and threat telemetry feed real-time Prometheus & Grafana dashboards.",
        overviewTitle: "Live Security Health Dashboards",
        overviewSubtitle: "Full attack visibility",
        overviewDetail: "Every blocked scraper attempt and response latency metric streams quietly to live monitoring boards without slowing down the store.",
        visualType: "telemetry-bus",
      },
    ],
    stageTimings: [
      { step: "01", label: "Tier 1 Loom", duration: "0.07ms", sharePct: 16 },
      { step: "02", label: "Redis Fast-Path", duration: "0.35ms", sharePct: 40 },
      { step: "03", label: "XGBoost Tier 2", duration: "4.2ms async", sharePct: 28 },
      { step: "04", label: "Kafka + Grafana", duration: "0ms block", sharePct: 16 },
    ],
    caseStudyConclusion: "SAGE proved that edge security and sub-millisecond performance don't have to trade off. Separating Tier 1 Redis Lua/Loom forwarding from Tier 2 FastAPI XGBoost scoring and Kafka telemetry protects protected e-commerce APIs with <0.12% false positives.",
    overviewConclusion: "SAGE protects revenue-critical websites without hurting customer conversion. Separating instant customer traffic from background AI bot detection eliminates sluggish pages and frustrating captchas alike.",

    problemContext: "Modern scrapers and automated credential-stuffing bots easily defeat brittle IP rate limits and user-agent heuristics using residential proxy networks. Performing heavy inline ML inference inside a web proxy kills throughput and causes JVM GC pauses.",
    constraints: [
      "Edge gateway latency under 0.5ms p99 on clean traffic.",
      "Inference throughput exceeding 4,000 req/s under active scraping attacks.",
      "Zero disruption to legitimate human visitors: False positive rate < 0.12% with Clopper-Pearson confidence.",
    ],

    architectureSummary: "Two-Tier Decoupled Reverse Proxy & Behavioral ML Pipeline",
    diagramType: "sage",
    lifecycle: [
      {
        step: "01",
        title: "Tier 1 Spring Boot + Loom Gateway",
        overviewTitle: "1. Front-Door Traffic Check",
        description: "Automated scrapers and human shoppers hit Java 21 virtual threads running atomic Token-Bucket limits and a Redis fast-path ban list.",
        overviewDescription: "Every incoming visitor enters the front gateway, where known bad scrapers are stopped immediately.",
        tech: "Spring Boot + Java 21 Loom",
      },
      {
        step: "02",
        title: "Forward Allowed → Upstream App",
        overviewTitle: "2. Fast-Lane for Real Shoppers",
        description: "Clean human sessions clear Tier 1 in 0.42ms p99 and forward directly to the protected e-commerce web app with zero ML wait.",
        overviewDescription: "Legitimate shoppers are passed straight through to the website at full speed without interruption.",
        tech: "Direct Protected Upstream",
      },
      {
        step: "03",
        title: "Tier 2 XGBoost + Redis 5m Cache",
        overviewTitle: "3. Background AI Scoring",
        description: "FastAPI ML service runs sliding-window XGBoost (Prod 7-Feat & Shadow 8-Feat) and caches bot probability back into Redis 7 for 5 minutes.",
        overviewDescription: "An AI scoring engine examines suspicious session timing patterns in the background and saves a temporary block flag when it catches a bot.",
        tech: "FastAPI XGBoost + Redis 7",
      },
      {
        step: "04",
        title: "Kafka Audit & Prometheus / Grafana",
        overviewTitle: "4. Live Logs & Threat Dashboards",
        description: "Asynchronous Kafka telemetry stream records audit events and feeds inference latency & threat dashboards in Prometheus and Grafana.",
        overviewDescription: "Logs every blocked attack and streams live traffic health graphs to the team's monitoring dashboard.",
        tech: "Kafka + Prometheus + Grafana",
      },
    ],

    tradeoffs: [
      {
        decision: "Project Loom Virtual Threads",
        alternative: "Reactive WebFlux / Netty non-blocking event loops",
        rationale: "Matches the 50,000+ concurrent connection capacity of Reactive Streams without the debugging complexity, colored functions, and stack trace fragmentation of Netty.",
      },
      {
        decision: "Decoupled Python ML via Kafka Stream",
        alternative: "In-JVM ONNX Runtime model execution",
        rationale: "Protects the edge reverse proxy from JVM garbage collection spikes during heavy tensor operations and allows independent horizontal autoscaling of ML workers.",
      },
      {
        decision: "Macro-Timing Entropy Features",
        alternative: "Browser canvas / WebGL device fingerprinting",
        rationale: "Device fingerprints degrade quickly behind VPNs and violate modern privacy sandboxes. Human inter-keystroke and click timing entropy is resilient against headless automation.",
      },
    ],

    testSetup: "Benchmarked with a distributed k6 load generator simulating 4,200 req/s consisting of 80% legitimate browsing behavior and 20% distributed headless Selenium/Playwright scrapers.",
    benchmarks: [
      { label: "Tier 1 Gate Latency", val: "< 0.45ms p99", detail: "Fast-path overhead" },
      { label: "Inference Throughput", val: "4,200 req/s", detail: "Sustained under load" },
      { label: "Classification ROC-AUC", val: "98.4%", detail: "Tested on 100k sessions" },
      { label: "False Positive Rate", val: "< 0.12%", detail: "95% Clopper-Pearson CI" },
    ],
    benchmarkComparisons: [
      {
        metric: "Edge Gateway p99 Overhead",
        current: "0.42ms (Loom + Lua)",
        currentPct: 95,
        baseline: "28.6ms (Inline ML Proxy)",
        baselinePct: 12,
        note: "68x lower latency by decoupling fast-path from ML inference.",
      },
      {
        metric: "Bot Detection ROC-AUC",
        current: "98.4% (XGBoost Entropy)",
        currentPct: 98,
        baseline: "64.2% (Static IP / Header)",
        baselinePct: 40,
        note: "34.2% detection improvement against residential proxy networks.",
      },
      {
        metric: "Legitimate User False Positive Rate",
        current: "0.11%",
        currentPct: 96,
        baseline: "3.8% (Heuristic WAF)",
        baselinePct: 30,
        note: "Zero legitimate user friction verified via Clopper-Pearson CI.",
      },
    ],
    verificationNote: "Sub-0.45ms p99 gateway latency validated at 4,200 requests/second with 98.4% bot detection ROC-AUC.",

    challenges: [
      {
        title: "JVM GC Stalls During Bulk Ingestion",
        problem: "Early architecture ran on-the-fly feature serialization inside the proxy JVM, generating transient objects that triggered young-gen GC pauses of 45ms.",
        solution: "Switched to zero-allocation byte buffers and offloaded all feature engineering asynchronously over Kafka, bringing p99 gateway latency below 0.45ms.",
      },
      {
        title: "Kafka Consumer Lag Spikes During Coordinated Scraping Waves",
        problem: "A sudden burst of 10,000 bot requests caused Kafka partition lag to spike to 8 seconds in the Tier 2 inference worker.",
        solution: "Implemented batch inference with micro-queuing in FastAPI and configured automated Kafka partition rebalancing with autoscaling consumer group replicas.",
      },
    ],
  },
  {
    id: "05",
    slug: "aviate",
    title: "Aviate",
    tagline: "OLAP data pipeline processing 6.4M flight records for sub-second analytical querying.",
    summary: "OLAP data pipeline processing 6.4M flight records for sub-second analytical querying. Leverages vectorized columnar processing and dbt Core dimensional star schemas to deliver sub-240ms p95 analytics without Spark cluster costs.",
    longDescription: "OLAP data pipeline processing 6.4M flight records for sub-second analytical querying. Leverages vectorized columnar processing and dbt Core dimensional star schemas to deliver sub-240ms p95 analytics without Spark cluster costs.",
    category: "Data",
    tag: "DATA ENGINEERING",
    tags: ["DuckDB", "dbt Core", "Airflow", "Supabase"],
    githubUrl: "https://github.com/ayushcodes27/aviate",
    demoUrl: "https://github.com/ayushcodes27/aviate#benchmarks",
    yearStatus: "Completed • 2026",
    keyMetric: "6.4M Records in 14.2s",
    corePattern: "Vectorized In-Process OLAP + dbt Marts",
    accent: "indigo",

    plainSummary: "An automated flight analytics pipeline that turns 6.4 million raw airline records into instant, interactive route dashboards—at $0 cluster cost.",
    technicalSummary: "Airflow-orchestrated Docker pipeline loading 6.4M BTS CSVs via in-process DuckDB into PostgreSQL Staging, modeled into 5 dbt Core marts (12 tests), and published to Supabase & Next.js 15.",
    problemStatement: "Analyzing multi-million row datasets usually demands heavyweight Spark/EMR clusters with slow boot times and high monthly cloud bills.",
    solutionStatement: "Orchestrates DuckDB in-process cleaning, PostgreSQL Staging, and 5 dbt Core dimensional marts (12 tests) inside Docker via Airflow, then publishes clean marts to Supabase and a Next.js 15 dashboard.",
    overviewProblem: "Crunching millions of raw airline delay files typically requires expensive cloud supercomputers that take minutes to warm up and cost hundreds of dollars every month.",
    overviewSolution: "Uses an automated modern workflow on a single lightweight machine to clean 6.4 million records, verify accuracy with 12 built-in quality checks, and power a sub-second analytics dashboard for free.",
    beforeAfter: {
      beforeTitle: "Heavy Spark Cluster & 12GB CSV OOM",
      beforeBadge: "$280/mo • 4.8s Queries",
      afterTitle: "Airflow + DuckDB + dbt → Supabase",
      afterBadge: "$0/mo • 0.18s Queries",
      overviewBeforeTitle: "Expensive Cloud Clusters & Slow Reports",
      overviewBeforeBadge: "$280/mo cost • Minutes to run",
      overviewAfterTitle: "Single-Machine Speed & Auto Checks",
      overviewAfterBadge: "$0/mo infra • 0.18s Dashboard",
    },
    resultsMetrics: [
      { value: "6.4M", label: "Records Ingested", detail: "14.2s batch runtime", sparkline: [20, 34, 48, 64, 76, 86, 94, 100] },
      { value: "0.18s", label: "Query Speed", detail: "Sub-second OLAP", sparkline: [94, 76, 56, 38, 24, 16, 12, 10] },
      { value: "$0/mo", label: "Cluster Fees", detail: "In-process engine", sparkline: [85, 62, 40, 22, 10, 8, 8, 8] },
    ],
    engineeringSpecs: [
      {
        title: "DuckDB In-Process Ingestion",
        subtitle: "6.4M BTS CSVs in 14.2s",
        detail: "Orchestrated by Apache Airflow inside Docker, DuckDB cleans raw BTS TranStats CSVs using vectorized C++ kernels before bulk loading PostgreSQL Staging.",
        overviewTitle: "High-Speed Local Data Crunch",
        overviewSubtitle: "No expensive cloud clusters needed",
        overviewDetail: "Processes over 6 million raw flight logs on a single machine in seconds, completely eliminating costly distributed server bills.",
        visualType: "duckdb-vector",
      },
      {
        title: "dbt Core Dimensional Modeling",
        subtitle: "5 Star Marts • 12 Tests",
        detail: "Transforms PostgreSQL Staging tables into 5 clean dimensional star-schema marts validated by 12 automated freshness, non-null, and key assertions.",
        overviewTitle: "12 Automated Data Quality Checks",
        overviewSubtitle: "Clean, trustworthy flight metrics",
        overviewDetail: "Automatically organizes tangled spreadsheets into 5 clear summary tables and verifies 12 quality rules so dashboards never show broken averages.",
        visualType: "dbt-star",
      },
      {
        title: "Supabase Cloud DW → Next.js 15",
        subtitle: "publish_marts.py • 0.18s KPIs",
        detail: "Syncs verified dimensional marts via publish_marts.py into Supabase managed cloud PostgreSQL, serving Next.js 15 route & delay dashboards.",
        overviewTitle: "Instant Cloud Dashboard Publishing",
        overviewSubtitle: "Live KPIs in under 0.2 seconds",
        overviewDetail: "Automatically publishes verified tables to the cloud analytics app so teams can slice airline delays and routes instantaneously.",
        visualType: "parquet-pack",
      },
    ],
    stageTimings: [
      { step: "01", label: "Airflow + BTS", duration: "1.8s", sharePct: 14 },
      { step: "02", label: "DuckDB Clean", duration: "6.8s", sharePct: 46 },
      { step: "03", label: "PG + dbt 12✓", duration: "4.6s", sharePct: 32 },
      { step: "04", label: "Supabase UI", duration: "0.18s", sharePct: 8 },
    ],
    caseStudyConclusion: "Aviate demonstrates that modern vectorized engines have reshaped mid-scale data engineering. Pairing Airflow orchestration with in-process DuckDB, PostgreSQL Staging, 5 dbt Core marts, and Supabase delivers sub-240ms cloud analytics at zero cluster overhead.",
    overviewConclusion: "Aviate proves that you don't need giant cloud budgets to run analytics on millions of rows. Automated orchestration and built-in data tests keep flight performance reports fast, reliable, and practically free to host.",

    problemContext: "Analyzing multi-million row historical airline datasets typically requires expensive, heavyweight distributed clusters (Spark/EMR) that suffer from executor spin-up latency and high cloud operational bills ($300+/mo for simple batch jobs).",
    constraints: [
      "Vectorized ETL batch execution under 20 seconds on 6.4M raw records.",
      "100% data freshness and quality validation via automated schema assertions.",
      "Analytical dashboard query latency under 250ms p95 across multi-dimensional flight delay metrics.",
    ],

    architectureSummary: "Vectorized OLAP ETL & Multi-Dimensional Data Marts",
    diagramType: "aviate",
    lifecycle: [
      {
        step: "01",
        title: "BTS Source & Airflow Trigger",
        overviewTitle: "1. Collect Raw Flight Files",
        description: "Apache Airflow DAG orchestrates raw batch extraction from 6.4M BTS TranStats flight CSVs into the containerized Docker pipeline.",
        overviewDescription: "Automatically pulls 6.4 million official flight records on schedule with zero manual file handling.",
        tech: "BTS CSVs + Apache Airflow",
      },
      {
        step: "02",
        title: "DuckDB In-Process Cleaning",
        overviewTitle: "2. Clean & Crunch in One Step",
        description: "DuckDB cleans and normalizes dates, carriers, and missing fields in-process across all CPU cores, then bulk loads PostgreSQL Staging.",
        overviewDescription: "Cleans messy timestamps, airport codes, and missing entries rapidly on a single machine before staging.",
        tech: "DuckDB → PostgreSQL Staging",
      },
      {
        step: "03",
        title: "dbt Core (5 Marts • 12 Tests)",
        overviewTitle: "3. Organize & Verify Quality",
        description: "Airflow triggers dbt Core to transform PostgreSQL Staging tables into 5 dimensional star marts validated by 12 automated data quality tests.",
        overviewDescription: "Reshapes data into 5 clear summary tables and runs 12 automated safety checks so no broken metrics reach the UI.",
        tech: "dbt Core (5 Marts • 12 Tests)",
      },
      {
        step: "04",
        title: "Supabase DW → Next.js 15 Dashboard",
        overviewTitle: "4. Publish Fast Cloud Dashboards",
        description: "publish_marts.py syncs verified marts to Supabase Cloud DW, serving sub-second KPIs, carrier routes, and delay analytics to Next.js 15.",
        overviewDescription: "Pushes the verified metrics to the cloud so airline route and delay charts load in a fraction of a second.",
        tech: "Supabase + Next.js 15",
      },
    ],

    tradeoffs: [
      {
        decision: "Vectorized In-Process DuckDB",
        alternative: "Distributed Apache Spark / PySpark cluster",
        rationale: "For datasets under 100GB, a single optimized multi-threaded DuckDB process outperforms Spark by eliminating JVM executor startup and network serialization overhead while saving $300+/month in cloud infra.",
      },
      {
        decision: "dbt Core Dimensional Star Schema",
        alternative: "Ad-hoc direct SQL view queries",
        rationale: "Ensures strict schema guarantees, prevents null-value propagation in flight delay calculations, and maintains deterministic, version-controlled metrics.",
      },
      {
        decision: "Apache Airflow Dockerized DAG",
        alternative: "Cron scripts or simple bash orchestrators",
        rationale: "Provides automatic failure retries, SLA alerting, execution dependency graphs, and backfill capabilities for historical flight data.",
      },
    ],

    testSetup: "Evaluated against 6.4M United States Department of Transportation on-time flight performance records on a commodity 8-core CPU.",
    benchmarks: [
      { label: "Volume Processed", val: "6.4M+ Flight Records", detail: "Full annual dataset" },
      { label: "Batch Vectorization Time", val: "14.2s", detail: "Columnar multi-threaded" },
      { label: "Analytical Query Latency", val: "< 240ms p95", detail: "Aggregated star marts" },
      { label: "Data Quality Assertions", val: "8/8 Passing", detail: "Automated dbt tests" },
    ],
    benchmarkComparisons: [
      {
        metric: "6.4M Record Aggregation Query",
        current: "0.18s (DuckDB Vectorized)",
        currentPct: 95,
        baseline: "4.82s (Pandas / SQLite)",
        baselinePct: 18,
        note: "26.7x query acceleration on dimensional aggregates.",
      },
      {
        metric: "Monthly Infrastructure Cost",
        current: "$0.00/mo (Local In-Process)",
        currentPct: 100,
        baseline: "$280/mo (Managed Spark)",
        baselinePct: 10,
        note: "Zero cloud cluster overhead for sub-100GB analytical workloads.",
      },
      {
        metric: "Peak Process Memory Footprint",
        current: "620MB (Streamed Parquet)",
        currentPct: 88,
        baseline: "4.1GB (Full In-Memory DF)",
        baselinePct: 25,
        note: "85% lower RAM usage through zero-copy columnar scanning.",
      },
    ],
    verificationNote: "Processed 6.4M flight records in 14.2 seconds with sub-240ms query latency and zero dbt test failures.",

    challenges: [
      {
        title: "Memory Spikes from Uncompressed CSV Ingestion",
        problem: "Early pipeline attempts to parse raw CSV files directly consumed 12GB+ RAM, causing out-of-memory crashes on small container instances.",
        solution: "Converted raw ingestion to streaming Apache Parquet with Snappy columnar compression, reducing memory footprint by 82% to 2.1GB peak.",
      },
      {
        title: "Null Value Propagation in Departure Delay Aggregations",
        problem: "Cancelled and diverted flights lacked departure delay values, which caused SQL SUM/AVG calculations to return skewed metrics or null results.",
        solution: "Implemented dbt conditional CASE transformations and added automated dbt test assertions ensuring no null values pollute downstream analytics marts.",
      },
    ],
  },
]
