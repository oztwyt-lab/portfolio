import { useState } from 'react';
import { motion } from 'framer-motion';

/* -------------------------------------------------------------------------- */
/* PLATE 06 — Tosyalı Machinery (2021) · Global Supply Chain & Cost Savings   */
/* -------------------------------------------------------------------------- */
export function TosyaliIllustration() {
  const routes = [
    { x: 96, y: 122, label: 'EU SUPPLIER' },
    { x: 454, y: 112, label: 'ASIA MFG' },
    { x: 136, y: 248, label: 'LOGISTICS' },
  ];
  const hub = { x: 274, y: 162 };

  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Global supply chain and procurement optimization saving $200-300K">
      <defs>
        <radialGradient id="tos-hub" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Latitude/longitude subtle globe arcs */}
      <ellipse cx="280" cy="180" rx="236" ry="134" fill="none" stroke="#0EA5E9" strokeOpacity="0.1" />
      <ellipse cx="280" cy="180" rx="150" ry="134" fill="none" stroke="#0EA5E9" strokeOpacity="0.1" />
      <line x1="44" y1="180" x2="516" y2="180" stroke="#0EA5E9" strokeOpacity="0.09" />
      <circle cx={hub.x} cy={hub.y} r="96" fill="url(#tos-hub)" />

      {/* Shipping arcs to Istanbul hub */}
      {routes.map((r, i) => {
        const mx = (r.x + hub.x) / 2;
        const my = Math.min(r.y, hub.y) - 42;
        return (
          <g key={r.label}>
            <path
              d={`M${r.x} ${r.y} Q${mx} ${my} ${hub.x} ${hub.y}`}
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              strokeDasharray="6 5"
            />
            <motion.circle
              cx={r.x}
              cy={r.y}
              r="4"
              fill="#7DD3FC"
              animate={{
                cx: [r.x, mx, hub.x],
                cy: [r.y, my, hub.y],
              }}
              transition={{ duration: 2.8, delay: i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx={r.x} cy={r.y} r="7" fill="#0A1622" stroke="#38BDF8" strokeWidth="1.8" />
            <text x={r.x} y={r.y + 22} textAnchor="middle" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {r.label}
            </text>
          </g>
        );
      })}

      {/* Istanbul Hub */}
      <motion.circle
        cx={hub.x}
        cy={hub.y}
        r="24"
        fill="none"
        stroke="#0EA5E9"
        animate={{ scale: [0.9, 1.45, 0.9], opacity: [0.8, 0.15, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
      />
      <circle cx={hub.x} cy={hub.y} r="12" fill="#0EA5E9" />
      <text x={hub.x} y={hub.y + 30} textAnchor="middle" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        ISTANBUL HUB
      </text>

      {/* Savings Readout Card */}
      <g transform="translate(316 232)">
        <rect width="206" height="92" rx="12" fill="#0A141D" stroke="#0EA5E9" strokeOpacity="0.45" />
        <text x="16" y="24" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1">
          EST. COST SAVED
        </text>
        <text x="16" y="54" fill="#F1EDE4" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="24">
          $200–300K
        </text>
        <text x="16" y="76" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          ↓ 3–5% unit price negotiated
        </text>
      </g>

      {/* Mini timeline badge */}
      <text x="38" y="44" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="10">
        TOSYALI MACHINERY · FEB–OCT 2021
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 07 — Insight Software (2022) · BI Dashboards & Client Enablement     */
/* -------------------------------------------------------------------------- */
export function InsightIllustration() {
  const bars = [38, 62, 54, 84, 72, 98];

  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Enterprise BI dashboard suite and Microsoft BI enablement workflow">
      {/* Stacked spreadsheet ghost transforming into clean BI dashboard */}
      <rect x="44" y="96" width="142" height="162" rx="10" fill="#121417" stroke="#64748B" strokeOpacity="0.35" strokeDasharray="4 4" />
      <text x="60" y="120" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
        MANUAL_REPORT_v9
      </text>
      {[138, 158, 178, 198, 218, 238].map((y) => (
        <rect key={y} x="60" y={y} width="108" height="8" rx="2" fill="#334155" fillOpacity="0.5" />
      ))}

      {/* Transformation arrow */}
      <motion.path
        d="M196 178 H234"
        stroke="#10B981"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 4"
        animate={{ strokeDashoffset: [0, -20] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
      />
      <path d="M226 170 L236 178 L226 186" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Crisp Self-Service BI Dashboard */}
      <rect x="248" y="54" width="270" height="252" rx="14" fill="#0A1412" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.6" />
      {/* Window bar */}
      <circle cx="268" cy="74" r="4" fill="#10B981" />
      <circle cx="282" cy="74" r="4" fill="#10B981" fillOpacity="0.45" />
      <circle cx="296" cy="74" r="4" fill="#10B981" fillOpacity="0.25" />
      <text x="316" y="78" fill="#6EE7B7" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        SELF-SERVICE BI
      </text>

      {/* KPI Chips */}
      {[
        { x: 266, w: 112, label: 'ADOPTION', val: 'ENTERPRISE' },
        { x: 388, w: 112, label: 'REPORTING', val: 'AUTOMATED' },
      ].map((chip) => (
        <g key={chip.label}>
          <rect x={chip.x} y="96" width={chip.w} height="48" rx="8" fill="#111C19" stroke="#10B981" strokeOpacity="0.28" />
          <text x={chip.x + 12} y="114" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="8">
            {chip.label}
          </text>
          <text x={chip.x + 12} y="132" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
            {chip.val}
          </text>
        </g>
      ))}

      {/* Animated Bar Chart */}
      <g transform="translate(268 164)">
        <rect width="230" height="122" rx="10" fill="#0C1714" stroke="#10B981" strokeOpacity="0.2" />
        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={20 + i * 33}
            width="20"
            rx="4"
            fill={i === 5 ? '#34D399' : '#10B981'}
            fillOpacity={0.35 + i * 0.12}
            initial={{ y: 104, height: 0 }}
            whileInView={{ y: 104 - h * 0.82, height: h * 0.82 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' }}
          />
        ))}
      </g>

      <text x="44" y="302" fill="#6EE7B7" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        TRAINING → MS BI PURCHASE
      </text>
      <text x="44" y="320" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="9">
        JAN–AUG 2022 · INSIGHT SOFTWARE
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 08 — Digital Turbine (2022–2024) · Triple Merger Data Convergence    */
/* -------------------------------------------------------------------------- */
export function DigitalTurbineIllustration() {
  const sources = [
    { y: 82, name: 'FYBER' },
    { y: 162, name: 'ADCOLONY' },
    { y: 242, name: 'DIGITAL TURBINE' },
    { y: 310, name: 'DATA.AI FEED' },
  ];
  const consumers = ['BI', 'PRODUCT', 'ACCOUNT MGMT', 'MARKETING', 'LEADERSHIP'];

  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Triple merger uniting Fyber, AdColony, Digital Turbine and Data.ai into one central source of truth">
      <defs>
        <radialGradient id="dt-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="280" cy="180" r="118" fill="url(#dt-core)" />

      {/* Left Source Nodes converging */}
      {sources.map((src, i) => (
        <g key={src.name}>
          <path
            d={`M156 ${src.y} C210 ${src.y}, 206 180, 240 180`}
            fill="none"
            stroke="#C084FC"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <motion.circle
            cx={156}
            cy={src.y}
            r="3.2"
            fill="#E9D5FF"
            animate={{
              cx: [156, 206, 240],
              cy: [src.y, (src.y + 180) / 2, 180],
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 2.2, delay: i * 0.4, repeat: Infinity }}
          />
          <rect x="26" y={src.y - 18} width="130" height="36" rx="8" fill="#130E1D" stroke="#A855F7" strokeOpacity={i === 3 ? 0.7 : 0.42} />
          <text x="91" y={src.y + 4} textAnchor="middle" fill={i === 3 ? '#E9D5FF' : '#F1EDE4'} fontFamily="JetBrains Mono, monospace" fontSize="9.2">
            {src.name}
          </text>
        </g>
      ))}

      {/* Central Single Source of Truth Core */}
      <motion.circle
        cx="280"
        cy="180"
        r="52"
        fill="none"
        stroke="#C084FC"
        strokeDasharray="6 6"
        strokeOpacity="0.45"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '280px 180px' }}
      />
      <circle cx="280" cy="180" r="40" fill="#160C28" stroke="#A855F7" strokeWidth="2.2" />
      <text x="280" y="176" textAnchor="middle" fill="#E9D5FF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
        CENTRAL
      </text>
      <text x="280" y="190" textAnchor="middle" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        DATA ASSET
      </text>

      {/* Right Consumer Teams radiating */}
      {consumers.map((team, i) => {
        const y = 72 + i * 54;
        return (
          <g key={team}>
            <path
              d={`M320 180 C354 180, 358 ${y}, 398 ${y}`}
              fill="none"
              stroke="#A855F7"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />
            <motion.circle
              cx={320}
              cy={180}
              r="3"
              fill="#C084FC"
              animate={{
                cx: [320, 360, 398],
                cy: [180, (180 + y) / 2, y],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 2.2, delay: 0.4 + i * 0.3, repeat: Infinity }}
            />
            <rect x="398" y={y - 16} width="136" height="32" rx="8" fill="#130E1D" stroke="#A855F7" strokeOpacity="0.35" />
            <text x="466" y={y + 4} textAnchor="middle" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {team}
            </text>
          </g>
        );
      })}

      <text x="280" y="34" textAnchor="middle" fill="#C084FC" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.2">
        TRIPLE MERGER → SINGLE SOURCE OF TRUTH
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 09 — AppSamurai (2025–2026) · Funnel + Fraud Radar + A/B Toggle      */
/* -------------------------------------------------------------------------- */
export function AppSamuraiIllustration() {
  const [variant, setVariant] = useState<'A' | 'B'>('B');
  const funnel =
    variant === 'B'
      ? [
          { label: 'SDK OPEN', w: 212, pct: '100%' },
          { label: 'OFFER VIEW', w: 174, pct: '82%' },
          { label: 'START TASK', w: 132, pct: '62%' },
          { label: 'COMPLETE', w: 96, pct: '45%' },
        ]
      : [
          { label: 'SDK OPEN', w: 212, pct: '100%' },
          { label: 'OFFER VIEW', w: 158, pct: '74%' },
          { label: 'START TASK', w: 102, pct: '48%' },
          { label: 'COMPLETE', w: 68, pct: '32%' },
        ];

  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative flex-1">
        <svg viewBox="0 0 560 296" className="h-full w-full" role="img" aria-label="Offerwall SDK funnel analytics and fraud detection radar flagging 40-50 accounts">
          {/* Left: Product Funnel */}
          <rect x="24" y="24" width="256" height="250" rx="14" fill="#0B1310" stroke="#22C55E" strokeOpacity="0.35" />
          <text x="42" y="48" fill="#4ADE80" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
            OFFERWALL FUNNEL · VAR {variant}
          </text>

          {funnel.map((step, i) => {
            const y = 72 + i * 48;
            return (
              <g key={step.label}>
                <text x="42" y={y + 12} fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  {step.label}
                </text>
                <text x="262" y={y + 12} textAnchor="end" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
                  {step.pct}
                </text>
                <rect x="42" y={y + 18} width="220" height="14" rx="7" fill="#16211B" />
                <motion.rect
                  x="42"
                  y={y + 18}
                  width={step.w}
                  height="14"
                  rx="7"
                  fill={variant === 'B' ? '#22C55E' : '#64748B'}
                  fillOpacity={0.9 - i * 0.14}
                  initial={{ width: step.w }}
                  animate={{ width: step.w }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />
              </g>
            );
          })}

          {/* Right: Fraud Velocity Radar */}
          <rect x="298" y="24" width="238" height="250" rx="14" fill="#140C10" stroke="#F43F5E" strokeOpacity="0.4" />
          <text x="316" y="48" fill="#FB7185" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
            FRAUD VELOCITY RADAR
          </text>

          <g transform="translate(417 150)">
            {[30, 56, 80].map((r) => (
              <circle key={r} cx="0" cy="0" r={r} fill="none" stroke="#F43F5E" strokeOpacity="0.22" />
            ))}
            <line x1="-80" y1="0" x2="80" y2="0" stroke="#F43F5E" strokeOpacity="0.16" />
            <line x1="0" y1="-80" x2="0" y2="80" stroke="#F43F5E" strokeOpacity="0.16" />

            {/* Radar Sweep */}
            <motion.path
              d="M0 0 L0 -80 A80 80 0 0 1 56 -56 Z"
              fill="#F43F5E"
              fillOpacity="0.26"
              animate={{ rotate: 360 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            />

            {/* Normal dots */}
            {[
              [-40, -18],
              [22, 34],
              [-14, 52],
              [48, 8],
              [-52, 22],
            ].map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="3" fill="#4ADE80" fillOpacity="0.7" />
            ))}

            {/* Flagged anomalous cluster */}
            {[
              [28, -32],
              [36, -24],
              [22, -22],
              [42, -38],
            ].map(([x, y], idx) => (
              <motion.circle
                key={idx}
                cx={x}
                cy={y}
                r="4"
                fill="#FB7185"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.2, delay: idx * 0.2, repeat: Infinity }}
                style={{ transformOrigin: `${x}px ${y}px` }}
              />
            ))}
          </g>

          <rect x="320" y="232" width="194" height="28" rx="6" fill="#F43F5E" fillOpacity="0.14" stroke="#F43F5E" strokeOpacity="0.4" />
          <text x="417" y="250" textAnchor="middle" fill="#FDA4AF" fontFamily="JetBrains Mono, monospace" fontSize="9.2" fontWeight="600">
            40–50 ACCOUNTS BLACKLISTED
          </text>
        </svg>
      </div>

      {/* Interactive A/B Experiment Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/35 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#98A0B2]">
            A/B Demo:
          </span>
          {(['A', 'B'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={`rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition ${
                variant === v
                  ? 'bg-[#22C55E]/20 text-[#4ADE80] ring-1 ring-[#22C55E]/50'
                  : 'bg-white/5 text-[#98A0B2] hover:bg-white/10 hover:text-white'
              }`}
            >
              Variant {v}
            </button>
          ))}
        </div>
        <span className="font-mono-tech text-[10px] text-[#98A0B2]">
          {variant === 'B' ? 'Illustrative ship decision: Go (+13pp)' : 'Control baseline (drop-off higher)'}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 10 — AI Consultant (2026–Now) · Interactive Multi-Agent Graph        */
/* -------------------------------------------------------------------------- */
const AGENTS = [
  { id: 'research', label: 'Research', x: 112, y: 78, note: 'Tracking new models, papers & benchmarks daily.' },
  { id: 'analysis', label: 'Data & Eval', x: 448, y: 78, note: 'Stress-testing accuracy, edge cases & ROI.' },
  { id: 'workflows', label: 'Workflows', x: 112, y: 214, note: 'Chaining tools & agents into repeatable systems.' },
  { id: 'shipping', label: 'Prototype', x: 448, y: 214, note: 'Turning ideas into live demos & real products.' },
] as const;

export function AiConsultantIllustration() {
  const [selected, setSelected] = useState<(typeof AGENTS)[number]['id']>('workflows');
  const activeAgent = AGENTS.find((a) => a.id === selected)!;

  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative flex-1">
        <svg viewBox="0 0 560 296" className="h-full w-full" role="img" aria-label="Interactive multi-agent AI workflow diagram">
          <defs>
            <radialGradient id="ai-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#818CF8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ai-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>

          <circle cx="280" cy="146" r="142" fill="url(#ai-halo)" />

          {/* Orbital Rings */}
          <motion.ellipse
            cx="280"
            cy="146"
            rx="168"
            ry="94"
            fill="none"
            stroke="url(#ai-stroke)"
            strokeOpacity="0.24"
            strokeDasharray="6 8"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '280px 146px' }}
          />

          {/* Connections */}
          {AGENTS.map((a, i) => {
            const isSel = a.id === selected;
            return (
              <g key={a.id}>
                <path
                  d={`M280 146 L${a.x} ${a.y}`}
                  stroke={isSel ? '#38BDF8' : '#818CF8'}
                  strokeOpacity={isSel ? 0.9 : 0.35}
                  strokeWidth={isSel ? 2.2 : 1.4}
                />
                <motion.circle
                  cx={280}
                  cy={146}
                  r={isSel ? 4.5 : 3}
                  fill={isSel ? '#7DD3FC' : '#A5B4FC'}
                  animate={{
                    cx: [280, a.x, 280],
                    cy: [146, a.y, 146],
                  }}
                  transition={{ duration: isSel ? 1.8 : 2.8, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                />
              </g>
            );
          })}

          {/* Central Orchestrator */}
          <circle cx="280" cy="146" r="46" fill="#0B1220" stroke="url(#ai-stroke)" strokeWidth="2.4" />
          <motion.circle
            cx="280"
            cy="146"
            r="56"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.35"
            animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 2.6, repeat: Infinity }}
            style={{ transformOrigin: '280px 146px' }}
          />
          <text x="280" y="142" textAnchor="middle" fill="#7DD3FC" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="12" letterSpacing="1.4">
            OGUZ
          </text>
          <text x="280" y="159" textAnchor="middle" fill="#F1EDE4" fillOpacity="0.8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            HUMAN-IN-LOOP
          </text>

          {/* Interactive Agent Nodes */}
          {AGENTS.map((a) => {
            const isSel = a.id === selected;
            return (
              <g key={a.id} onClick={() => setSelected(a.id)} className="cursor-pointer">
                <rect
                  x={a.x - 62}
                  y={a.y - 24}
                  width="124"
                  height="48"
                  rx="12"
                  fill={isSel ? '#0F1F33' : '#0E111B'}
                  stroke={isSel ? '#38BDF8' : '#818CF8'}
                  strokeOpacity={isSel ? 0.95 : 0.42}
                  strokeWidth={isSel ? 2 : 1.2}
                />
                <circle cx={a.x - 40} cy={a.y} r="5" fill={isSel ? '#38BDF8' : '#818CF8'} />
                <text x={a.x - 27} y={a.y + 4} fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="10.2" fontWeight="500">
                  {a.label}
                </text>
              </g>
            );
          })}

          <text x="280" y="276" textAnchor="middle" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1">
            CLICK ANY AGENT NODE TO INSPECT
          </text>
        </svg>
      </div>

      {/* Interactive Status Bar */}
      <div className="border-t border-white/10 bg-black/35 px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {AGENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelected(a.id)}
              className={`rounded-full px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition ${
                a.id === selected
                  ? 'bg-[#38BDF8]/20 text-[#7DD3FC] ring-1 ring-[#38BDF8]/50'
                  : 'bg-white/5 text-[#98A0B2] hover:bg-white/10 hover:text-white'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
        <p className="mt-2 font-mono-tech text-[11px] text-[#98A0B2]">
          <span className="text-[#38BDF8]">→</span> {activeAgent.note}
        </p>
      </div>
    </div>
  );
}
