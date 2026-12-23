import { useState } from 'react';
import { motion } from 'framer-motion';

/* -------------------------------------------------------------------------- */
/* PLATE 01 — Yeditepe University (2016–2021) · EEE Blueprint & Campus         */
/* -------------------------------------------------------------------------- */
export function YeditepeIllustration() {
  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Yeditepe University electrical engineering blueprint illustration">
      <defs>
        <linearGradient id="yed-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
        </linearGradient>
        <pattern id="yed-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#F59E0B" strokeOpacity="0.09" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="560" height="360" fill="url(#yed-grid)" />
      <circle cx="280" cy="175" r="145" fill="url(#yed-glow)" />

      {/* Architectural campus silhouette */}
      <g stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="1.5" fill="#14110B">
        <rect x="92" y="168" width="90" height="110" rx="2" />
        <rect x="182" y="118" width="196" height="160" rx="2" />
        <rect x="378" y="168" width="90" height="110" rx="2" />
        {/* Classical triangular pediment */}
        <path d="M170 118 L280 68 L390 118 Z" fill="#18130B" />
        {/* Columns */}
        {[206, 236, 266, 296, 326, 356].map((x) => (
          <line key={x} x1={x} y1="132" x2={x} y2="262" strokeOpacity="0.35" />
        ))}
        {/* Campus gate arch */}
        <path d="M254 278 L254 234 A26 26 0 0 1 306 234 L306 278" fill="#090A0D" strokeOpacity="0.7" />
        {/* Side windows */}
        {[110, 140, 396, 426].map((x) => (
          <g key={x}>
            <rect x={x} y="188" width="18" height="22" rx="1" fill="#F59E0B" fillOpacity="0.14" strokeOpacity="0.4" />
            <rect x={x} y="226" width="18" height="22" rx="1" fill="#F59E0B" fillOpacity="0.08" strokeOpacity="0.4" />
          </g>
        ))}
      </g>

      {/* PCB Circuit Traces branching outward */}
      <g stroke="#F59E0B" strokeWidth="1.5" fill="none" strokeOpacity="0.55">
        <motion.path
          d="M92 210 H52 V120 H88"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.path
          d="M468 210 H508 V120 H472"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M280 68 V38 H440"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
        />
      </g>

      {/* Signal nodes pulsing */}
      {[
        [88, 120],
        [472, 120],
        [440, 38],
        [52, 210],
        [508, 210],
      ].map(([cx, cy], idx) => (
        <motion.circle
          key={idx}
          cx={cx}
          cy={cy}
          r="4"
          fill="#F59E0B"
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.35, 0.9] }}
          transition={{ duration: 2.2, delay: idx * 0.3, repeat: Infinity }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}

      {/* Live Oscilloscope baseline at bottom */}
      <rect x="64" y="294" width="432" height="40" rx="8" fill="#0B0C10" stroke="#F59E0B" strokeOpacity="0.28" />
      <motion.path
        d="M80 314 Q102 296 124 314 T168 314 T212 314 T256 314 T300 314 T344 314 T388 314 T432 314 T476 314"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: [0.65, 1, 0.65] }}
        transition={{ pathLength: { duration: 1.8, ease: 'easeInOut' }, opacity: { duration: 2.4, repeat: Infinity } }}
      />

      {/* Year & Degree stamp */}
      <text x="88" y="42" fill="#FBBF24" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.6">
        EST. 2016 · B.SC. EEE
      </text>
      <text x="446" y="42" fill="#F1EDE4" fillOpacity="0.65" fontFamily="JetBrains Mono, monospace" fontSize="10" textAnchor="start">
        2021
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 02 — IBM Ambassador (Jul 2018) · Raspberry Pi + Watson Workshops     */
/* -------------------------------------------------------------------------- */
export function IbmIllustration() {
  const nodes = [
    { x: 112, y: 104, label: 'RASPBERRY PI' },
    { x: 448, y: 104, label: 'IBM WATSON' },
    { x: 112, y: 266, label: 'PYTHON' },
    { x: 448, y: 266, label: 'SPSS' },
  ];

  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="IBM Ambassador workshops connecting Raspberry Pi, Python, SPSS, and IBM Watson">
      <defs>
        <radialGradient id="ibm-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="280" cy="184" r="150" fill="url(#ibm-halo)" />

      {/* Connecting data paths */}
      {nodes.map((node, i) => (
        <g key={node.label}>
          <path
            d={`M280 184 Q ${(280 + node.x) / 2} ${node.y} ${node.x} ${node.y}`}
            fill="none"
            stroke="#3B82F6"
            strokeOpacity="0.38"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <motion.circle
            cx={280}
            cy={184}
            r="3.5"
            fill="#93C5FD"
            animate={{
              cx: [280, (280 + node.x) / 2, node.x],
              cy: [184, node.y, node.y],
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 2.6, delay: i * 0.55, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>
      ))}

      {/* Central Watson / Ambassador Orbit */}
      <motion.circle
        cx="280"
        cy="184"
        r="74"
        fill="none"
        stroke="#60A5FA"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeDasharray="8 6"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '280px 184px' }}
      />
      <circle cx="280" cy="184" r="54" fill="#0B1220" stroke="#3B82F6" strokeWidth="2" />
      <text x="280" y="177" textAnchor="middle" fill="#93C5FD" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="15" letterSpacing="2">
        IBM
      </text>
      <text x="280" y="196" textAnchor="middle" fill="#F1EDE4" fillOpacity="0.8" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.2">
        AMBASSADOR
      </text>
      <text x="280" y="211" textAnchor="middle" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        JUL 2018
      </text>

      {/* Corner Tech Cards */}
      {nodes.map((node) => (
        <g key={node.label}>
          <rect
            x={node.x - 62}
            y={node.y - 26}
            width="124"
            height="52"
            rx="12"
            fill="#0D1321"
            stroke="#3B82F6"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <circle cx={node.x - 42} cy={node.y} r="5" fill="#3B82F6" fillOpacity="0.85" />
          <text x={node.x - 30} y={node.y + 4} fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500">
            {node.label}
          </text>
        </g>
      ))}

      {/* Mini workshop attendees bar */}
      <g transform="translate(174 300)">
        <rect width="212" height="36" rx="18" fill="#0D1321" stroke="#3B82F6" strokeOpacity="0.3" />
        {[24, 42, 60].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy="18" r="7" fill={i === 1 ? '#3B82F6' : '#1E3A8A'} stroke="#93C5FD" strokeOpacity="0.5" />
          </g>
        ))}
        <text x="80" y="22" fill="#F1EDE4" fillOpacity="0.8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          STUDENT WORKSHOPS
        </text>
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 03 — Teksan Internship (Aug 2018) · Generator Panel + SAP ABAP       */
/* -------------------------------------------------------------------------- */
export function TeksanIllustration() {
  const switches = [
    { x: 108, on: true, label: 'CB-01' },
    { x: 162, on: true, label: 'CB-02' },
    { x: 216, on: false, label: 'CB-03' },
    { x: 270, on: true, label: 'CB-04' },
  ];

  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Teksan electrical generator control panel and SAP ABAP interface">
      {/* Main industrial panel cabinet */}
      <rect x="64" y="42" width="276" height="274" rx="12" fill="#13100E" stroke="#F97316" strokeOpacity="0.5" strokeWidth="1.6" />
      <rect x="78" y="56" width="248" height="246" rx="6" fill="#0B0B0D" stroke="#F97316" strokeOpacity="0.2" />

      {/* Header strip */}
      <text x="96" y="80" fill="#FB923C" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.2">
        TEKSAN · GEN-PANEL 400V
      </text>
      <motion.circle
        cx="306"
        cy="76"
        r="4.5"
        fill="#22C55E"
        animate={{ opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* Analog Voltage & Frequency Gauges */}
      {[
        { cx: 146, label: 'V-OUT', value: '400V', angle: -24 },
        { cx: 258, label: 'FREQ', value: '50Hz', angle: 16 },
      ].map((g) => (
        <g key={g.label}>
          <circle cx={g.cx} cy="144" r="38" fill="#151210" stroke="#F97316" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d={`M ${g.cx - 28} 156 A 30 30 0 1 1 ${g.cx + 28} 156`} fill="none" stroke="#F97316" strokeOpacity="0.28" strokeWidth="4" />
          <motion.line
            x1={g.cx}
            y1="144"
            x2={g.cx}
            y2="116"
            stroke="#FB923C"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ rotate: [g.angle - 8, g.angle + 6, g.angle - 8] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${g.cx}px 144px` }}
          />
          <circle cx={g.cx} cy="144" r="4" fill="#F97316" />
          <text x={g.cx} y="168" textAnchor="middle" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            {g.value}
          </text>
          <text x={g.cx} y="198" textAnchor="middle" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            {g.label}
          </text>
        </g>
      ))}

      {/* Circuit Breaker Bank */}
      {switches.map((sw) => (
        <g key={sw.label}>
          <rect x={sw.x} y="220" width="38" height="58" rx="4" fill="#181512" stroke="#F97316" strokeOpacity="0.3" />
          <rect
            x={sw.x + 11}
            y={sw.on ? 230 : 248}
            width="16"
            height="20"
            rx="2"
            fill={sw.on ? '#F97316' : '#3F3F46'}
          />
          <text x={sw.x + 19} y="292" textAnchor="middle" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="8">
            {sw.label}
          </text>
        </g>
      ))}

      {/* Connector cable to SAP ABAP terminal */}
      <motion.path
        d="M340 184 H378 V142 H396"
        fill="none"
        stroke="#FB923C"
        strokeWidth="2"
        strokeDasharray="6 4"
        animate={{ strokeDashoffset: [0, -20] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />

      {/* SAP ABAP mini terminal */}
      <rect x="396" y="88" width="114" height="176" rx="10" fill="#0E1117" stroke="#F97316" strokeOpacity="0.4" />
      <text x="410" y="112" fill="#FB923C" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        SAP ABAP
      </text>
      <line x1="410" y1="122" x2="496" y2="122" stroke="#F97316" strokeOpacity="0.2" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#D1D5DB">
        <text x="410" y="144">REPORT Z_PNL.</text>
        <text x="410" y="162" fill="#FB923C">SELECT *</text>
        <text x="410" y="178">  FROM z_bom</text>
        <text x="410" y="194">  INTO TABLE</text>
        <text x="410" y="210">  lt_parts.</text>
        <motion.rect
          x="410"
          y="224"
          width="54"
          height="16"
          rx="3"
          fill="#22C55E"
          fillOpacity="0.2"
          stroke="#22C55E"
          strokeOpacity="0.6"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <text x="437" y="235" textAnchor="middle" fill="#86EFAC" fontSize="7.5">
          ASSEMBLED
        </text>
      </g>

      <text x="396" y="294" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        FACTORY + ERP
      </text>
      <text x="396" y="310" fill="#F1EDE4" fillOpacity="0.8" fontFamily="JetBrains Mono, monospace" fontSize="9">
        AUG 2018
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 04 — Robotaxi (2019) · Autonomous Vehicle + LiDAR Sweep + P4 Badge   */
/* -------------------------------------------------------------------------- */
export function RobotaxiIllustration() {
  return (
    <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Autonomous Robotaxi vehicle with LiDAR scan lines finishing 4th place">
      <defs>
        <linearGradient id="lidar-cone" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Track curved lanes */}
      <path d="M-20 278 Q220 264 580 120" fill="none" stroke="#EF4444" strokeOpacity="0.22" strokeWidth="92" />
      <motion.path
        d="M-20 278 Q220 264 580 120"
        fill="none"
        stroke="#F1EDE4"
        strokeOpacity="0.3"
        strokeWidth="2"
        strokeDasharray="16 14"
        animate={{ strokeDashoffset: [0, -60] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />
      <path d="M-20 232 Q216 218 564 76" fill="none" stroke="#EF4444" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M-20 324 Q224 310 596 164" fill="none" stroke="#EF4444" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Autonomous vehicle chassis */}
      <g transform="translate(158 196) rotate(-14)">
        {/* LiDAR scan cone */}
        <motion.path
          d="M118 0 L282 -68 A176 176 0 0 1 282 68 Z"
          fill="url(#lidar-cone)"
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        {/* Sensor rings */}
        {[34, 58, 84].map((r, i) => (
          <motion.circle
            key={r}
            cx="68"
            cy="0"
            r={r}
            fill="none"
            stroke="#F87171"
            strokeWidth="1"
            animate={{ opacity: [0, 0.65, 0], scale: [0.8, 1.35, 1.5] }}
            transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity }}
            style={{ transformOrigin: '68px 0px' }}
          />
        ))}
        {/* Wheels */}
        <rect x="20" y="-34" width="28" height="10" rx="3" fill="#090A0D" stroke="#F87171" strokeOpacity="0.5" />
        <rect x="78" y="-34" width="28" height="10" rx="3" fill="#090A0D" stroke="#F87171" strokeOpacity="0.5" />
        <rect x="20" y="24" width="28" height="10" rx="3" fill="#090A0D" stroke="#F87171" strokeOpacity="0.5" />
        <rect x="78" y="24" width="28" height="10" rx="3" fill="#090A0D" stroke="#F87171" strokeOpacity="0.5" />
        {/* Body */}
        <rect x="4" y="-26" width="122" height="52" rx="14" fill="#181214" stroke="#EF4444" strokeWidth="2" />
        {/* Windshield */}
        <rect x="80" y="-18" width="26" height="36" rx="6" fill="#EF4444" fillOpacity="0.22" stroke="#FCA5A5" strokeOpacity="0.6" />
        {/* Rear window */}
        <rect x="16" y="-16" width="18" height="32" rx="5" fill="#EF4444" fillOpacity="0.14" stroke="#FCA5A5" strokeOpacity="0.4" />
        {/* Roof LiDAR dome */}
        <circle cx="62" cy="0" r="10" fill="#090A0D" stroke="#F87171" strokeWidth="1.6" />
        <motion.line
          x1="62"
          y1="0"
          x2="70"
          y2="0"
          stroke="#FCA5A5"
          strokeWidth="2"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '62px 0px' }}
        />
        {/* Headlights */}
        <rect x="122" y="-18" width="5" height="9" rx="2" fill="#FEF08A" />
        <rect x="122" y="9" width="5" height="9" rx="2" fill="#FEF08A" />
      </g>

      {/* Detected obstacle markers */}
      <g>
        <rect x="424" y="138" width="22" height="22" rx="3" fill="none" stroke="#FCA5A5" strokeDasharray="3 2" />
        <text x="435" y="130" textAnchor="middle" fill="#FCA5A5" fontFamily="JetBrains Mono, monospace" fontSize="8">
          OBJ 98%
        </text>
      </g>

      {/* P4 Podium Badge */}
      <g transform="translate(36 32)">
        <rect width="128" height="62" rx="12" fill="#130E10" stroke="#EF4444" strokeOpacity="0.55" />
        <text x="18" y="34" fill="#F87171" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="26">
          P4
        </text>
        <text x="60" y="28" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
          4TH PLACE
        </text>
        <text x="60" y="44" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          ROBOTAXI '19
        </text>
      </g>

      {/* Team label */}
      <text x="524" y="328" textAnchor="end" fill="#F1EDE4" fillOpacity="0.72" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        YEDITEPE AUTONOMOUS VEHICLE TEAM · DESIGN ENGINEER
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PLATE 05 — Graduation Thesis (IJETER) · Interactive Smart-City Intersection*/
/* -------------------------------------------------------------------------- */
const SUBSYSTEMS = [
  { id: 'pathfinder', label: 'Pathfinder', desc: 'Reroutes vehicles around congested segments.' },
  { id: 'lights', label: 'Traffic Light', desc: 'Adapts signal cycles to real-time density.' },
  { id: 'supervisory', label: 'Supervisory', desc: 'Classifies congestion levels across nodes.' },
  { id: 'test', label: 'Test Op', desc: 'Validates IoT behavior inside CupCarbon.' },
] as const;

export function ThesisIllustration() {
  const [active, setActive] = useState<(typeof SUBSYSTEMS)[number]['id']>('pathfinder');
  const current = SUBSYSTEMS.find((s) => s.id === active)!;

  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative flex-1">
        <svg viewBox="0 0 560 296" className="h-full w-full" role="img" aria-label="IoT smart city traffic management intersection simulation on CupCarbon">
          {/* City blocks */}
          <g fill="#0D1415" stroke="#14B8A6" strokeOpacity="0.22">
            <rect x="30" y="18" width="194" height="92" rx="10" />
            <rect x="336" y="18" width="194" height="92" rx="10" />
            <rect x="30" y="184" width="194" height="92" rx="10" />
            <rect x="336" y="184" width="194" height="92" rx="10" />
          </g>

          {/* Roadways */}
          <rect x="224" y="0" width="112" height="296" fill="#0B0F12" />
          <rect x="0" y="110" width="560" height="74" fill="#0B0F12" />
          <line x1="280" y1="0" x2="280" y2="296" stroke="#F1EDE4" strokeOpacity="0.16" strokeDasharray="10 10" />
          <line x1="0" y1="147" x2="560" y2="147" stroke="#F1EDE4" strokeOpacity="0.16" strokeDasharray="10 10" />

          {/* Congested zone pulse */}
          <motion.rect
            x="234"
            y="122"
            width="92"
            height="50"
            rx="10"
            fill="#F43F5E"
            animate={{ opacity: active === 'supervisory' ? [0.22, 0.45, 0.22] : [0.1, 0.22, 0.1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />

          {/* Alternate Pathfinder route */}
          <motion.path
            d="M40 166 H196 Q210 166 210 150 V16 Q210 8 228 8 H312"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth={active === 'pathfinder' ? '3.5' : '2'}
            strokeDasharray="8 6"
            animate={{ strokeDashoffset: [0, -28], opacity: active === 'pathfinder' ? 1 : 0.4 }}
            transition={{ strokeDashoffset: { duration: 1.4, repeat: Infinity, ease: 'linear' } }}
          />
          <motion.circle
            cx={40}
            cy={166}
            r="5"
            fill="#5EEAD4"
            animate={{
              cx: [40, 210, 210, 312],
              cy: [166, 166, 8, 8],
            }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Standard traffic dots */}
          <motion.rect
            x="20"
            y="153"
            width="16"
            height="9"
            rx="3"
            fill="#F1EDE4"
            fillOpacity="0.7"
            animate={{ x: [20, 216] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          <motion.rect
            x="294"
            y="280"
            width="9"
            height="16"
            rx="3"
            fill="#2DD4BF"
            animate={{ y: [280, 14] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />

          {/* IoT sensor nodes */}
          {[
            [212, 98],
            [348, 98],
            [212, 196],
            [348, 196],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <motion.circle
                cx={cx}
                cy={cy}
                r={active === 'supervisory' || active === 'test' ? 22 : 14}
                fill="none"
                stroke="#14B8A6"
                animate={{ opacity: [0.6, 0.1, 0.6], scale: [0.85, 1.35, 0.85] }}
                transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />
              <circle cx={cx} cy={cy} r="6" fill="#0B0F12" stroke="#2DD4BF" strokeWidth="2" />
            </g>
          ))}

          {/* Dynamic Traffic Light Pod */}
          <g transform="translate(362 28)">
            <rect width="144" height="68" rx="10" fill="#090D0E" stroke="#14B8A6" strokeOpacity={active === 'lights' ? 0.9 : 0.4} />
            <text x="14" y="22" fill="#5EEAD4" fontFamily="JetBrains Mono, monospace" fontSize="9">
              SIGNAL STATE
            </text>
            <motion.circle cx="24" cy="44" r="7" fill="#EF4444" animate={{ opacity: [0.25, 0.25, 1] }} transition={{ duration: 3.6, repeat: Infinity }} />
            <motion.circle cx="48" cy="44" r="7" fill="#F59E0B" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 3.6, repeat: Infinity }} />
            <motion.circle cx="72" cy="44" r="7" fill="#22C55E" animate={{ opacity: [1, 0.25, 0.25] }} transition={{ duration: 3.6, repeat: Infinity }} />
            <text x="92" y="48" fill="#F1EDE4" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              AUTO
            </text>
          </g>

          {/* CupCarbon label */}
          <text x="46" y="48" fill="#5EEAD4" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
            CUPCARBON IOT SIM
          </text>
          <text x="46" y="68" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="9">
            IJETER · VOL. 9 NO. 11
          </text>
          <text x="46" y="84" fill="#98A0B2" fontFamily="JetBrains Mono, monospace" fontSize="9">
            NOV 2021 · PP. 1387–1394
          </text>
        </svg>
      </div>

      {/* Interactive Subsystem Selector */}
      <div className="border-t border-white/10 bg-black/35 px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {SUBSYSTEMS.map((s) => {
            const isSelected = s.id === active;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(s.id)}
                className={`rounded-full px-2.5 py-1 font-mono-tech text-[10px] tracking-wider uppercase transition ${
                  isSelected
                    ? 'bg-[#14B8A6]/20 text-[#5EEAD4] ring-1 ring-[#14B8A6]/50'
                    : 'bg-white/5 text-[#98A0B2] hover:bg-white/10 hover:text-white'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 font-mono-tech text-[11px] text-[#98A0B2]">
          <span className="text-[#5EEAD4]">→</span> {current.desc}
        </p>
      </div>
    </div>
  );
}
