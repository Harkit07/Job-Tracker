"use client";

import React from "react";
import {
  Briefcase,
  MessageSquare,
  Users,
  Gift,
  Calendar,
  Download,
  ChevronRight,
  ChevronDown,
  Bell,
  Sparkles,
} from "lucide-react";

const FUNNEL_STAGES = [
  { label: "Wishlist", count: 8, color: "#10b981", width: 82, height: 68 },
  { label: "Applied", count: 18, color: "#8b5cf6", width: 86, height: 104 },
  { label: "Interview", count: 6, color: "#06b6d4", width: 74, height: 64 },
  { label: "Offer", count: 2, color: "#f59e0b", width: 62, height: 38 },
  { label: "Rejected", count: 12, color: "#ef4444", width: 82, height: 104 },
];

const CONNECTORS = ["85.5%", "73.5%", "36%", "20%"];

// Precompute exact geometry once so no undefined array indexing happens in render
const CY = 95;
const GAP = 64;
const START_X = 16;

interface ComputedStage {
  label: string;
  count: number;
  color: string;
  width: number;
  height: number;
  x: number;
}

const COMPUTED_STAGES: ComputedStage[] = (() => {
  let cursor = START_X;
  return FUNNEL_STAGES.map((stage) => {
    const computed: ComputedStage = {
      ...stage,
      x: cursor,
    };
    cursor += stage.width + GAP;
    return computed;
  });
})();

interface ComputedConnector {
  pct: string;
  x1: number;
  x2: number;
  cx: number;
  h1: number;
  h2: number;
  fromColor: string;
  toColor: string;
}

const COMPUTED_CONNECTORS: ComputedConnector[] = COMPUTED_STAGES.slice(
  0,
  -1,
).map((stage, i) => {
  const next = COMPUTED_STAGES[i + 1]!;
  const x1 = stage.x + stage.width;
  const x2 = next.x;
  return {
    pct: CONNECTORS[i] ?? "",
    x1,
    x2,
    cx: (x1 + x2) / 2,
    h1: stage.height / 2,
    h2: next.height / 2,
    fromColor: stage.color,
    toColor: next.color,
  };
});

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Dashboard &amp; Analytics
          </h1>

          <div className="flex items-center gap-2.5">
            <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              Last 30 Days
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>

            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors">
              <Download className="w-3.5 h-3.5" />
              Export Report
            </button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                Total Applications
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div className="flex items-end justify-between mt-1">
              <div>
                <div className="text-2xl font-bold text-white leading-none">
                  42
                </div>
                <div className="text-[11px] text-emerald-400 mt-1.5">
                  +8 this week
                </div>
              </div>
              <svg className="w-24 h-10 overflow-visible" viewBox="0 0 100 40">
                <path
                  d="M 2 32 Q 15 28, 25 30 T 45 22 T 68 18 T 88 10 T 98 4"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="98" cy="4" r="2.5" fill="#10b981" />
              </svg>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                Response Rate
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white leading-none">
                42.8%
              </div>
              <div className="text-[11px] text-emerald-400 mt-1.5 mb-2.5">
                +4.2% vs last month
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[42.8%] rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                Interview Rate
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white leading-none">
                14.3%
              </div>
              <div className="text-[11px] text-gray-400 mt-1.5">
                6 interviews scheduled
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-emerald-400" />
                Offers Received
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white leading-none">
                  2
                </div>
                <div className="text-[11px] text-gray-400 mt-1.5">
                  Target: 3
                </div>
              </div>
              <div className="relative w-10 h-10">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/10"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-400"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeDasharray="66, 100"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-5">
            {/* Application Funnel Card */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <div className="mb-2">
                <h2 className="text-sm font-semibold text-white">
                  Application Funnel
                </h2>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  A smooth horizontal funnel from Recharts
                </p>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 880 200"
                  className="w-full min-w-[680px] h-auto"
                >
                  <defs>
                    {COMPUTED_CONNECTORS.map((conn, i) => (
                      <linearGradient
                        key={i}
                        id={`ribbon-${i}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop
                          offset="0%"
                          stopColor={conn.fromColor}
                          stopOpacity="0.55"
                        />
                        <stop
                          offset="100%"
                          stopColor={conn.toColor}
                          stopOpacity="0.55"
                        />
                      </linearGradient>
                    ))}

                    {COMPUTED_STAGES.map((s, i) => (
                      <filter
                        key={i}
                        id={`glow-${i}`}
                        x="-30%"
                        y="-30%"
                        width="160%"
                        height="160%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="0"
                          stdDeviation="10"
                          floodColor={s.color}
                          floodOpacity="0.35"
                        />
                      </filter>
                    ))}
                  </defs>

                  {/* Ribbons between stages */}
                  {COMPUTED_CONNECTORS.map((conn, i) => {
                    const midX = conn.cx;
                    const d = `
                      M ${conn.x1} ${CY - conn.h1}
                      C ${midX} ${CY - conn.h1}, ${midX} ${CY - conn.h2}, ${conn.x2} ${CY - conn.h2}
                      L ${conn.x2} ${CY + conn.h2}
                      C ${midX} ${CY + conn.h2}, ${midX} ${CY + conn.h1}, ${conn.x1} ${CY + conn.h1}
                      Z
                    `;
                    return <path key={i} d={d} fill={`url(#ribbon-${i})`} />;
                  })}

                  {/* Stage rounded rects + labels */}
                  {COMPUTED_STAGES.map((stage, i) => {
                    const y = CY - stage.height / 2;
                    const centerX = stage.x + stage.width / 2;
                    return (
                      <g key={stage.label}>
                        <rect
                          x={stage.x}
                          y={y}
                          width={stage.width}
                          height={stage.height}
                          rx="16"
                          fill={stage.color}
                          filter={`url(#glow-${i})`}
                        />
                        <text
                          x={centerX}
                          y={CY + stage.height / 2 + 22}
                          textAnchor="middle"
                          fill="#9ca3af"
                          fontSize="11"
                        >
                          {stage.label}
                        </text>
                        <text
                          x={centerX}
                          y={CY + stage.height / 2 + 40}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="13"
                          fontWeight="700"
                        >
                          {stage.count}
                        </text>
                      </g>
                    );
                  })}

                  {/* Percentage pills centered between stages */}
                  {COMPUTED_CONNECTORS.map((conn, i) => (
                    <g key={i}>
                      <rect
                        x={conn.cx - 22}
                        y={CY - 10}
                        width="44"
                        height="20"
                        rx="6"
                        fill="#0b101d"
                        fillOpacity="0.85"
                        stroke="rgba(255,255,255,0.08)"
                      />
                      <text
                        x={conn.cx}
                        y={CY + 4}
                        textAnchor="middle"
                        fill="#d1d5db"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {conn.pct}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Weekly Activity Card */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <div className="mb-6">
                <h2 className="text-sm font-semibold text-white">
                  Weekly Activity
                </h2>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  Applications sent over past 6 weeks
                </p>
              </div>

              <div className="relative h-56 flex flex-col justify-between">
                <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-gray-500 pointer-events-none">
                  {[12, 9, 6, 3, 0].map((v) => (
                    <div key={v} className="flex items-center gap-2">
                      <span className="w-4">{v}</span>
                      <div
                        className={`flex-1 border-b ${
                          v === 0 ? "border-white/10" : "border-white/5"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="relative z-10 flex-1 flex items-end justify-around pt-4 pl-6 pb-6">
                  {[
                    { label: "Week 1", total: 5, green: 2, cyan: 1, purple: 2 },
                    { label: "Week 2", total: 8, green: 4, cyan: 1, purple: 3 },
                    { label: "Week 3", total: 7, green: 3, cyan: 1, purple: 3 },
                    {
                      label: "Week 4",
                      total: 12,
                      green: 5,
                      cyan: 2,
                      purple: 5,
                    },
                    { label: "Week 5", total: 6, green: 2, cyan: 2, purple: 2 },
                    { label: "Week 6", total: 4, green: 1, cyan: 1, purple: 2 },
                  ].map((bar) => (
                    <div
                      key={bar.label}
                      className="relative flex flex-col items-center gap-2 w-12 sm:w-16"
                    >
                      <span className="text-[10px] text-gray-300 font-medium">
                        {bar.total}
                      </span>
                      <div
                        className="w-10 sm:w-12 flex flex-col-reverse rounded-t-md overflow-hidden"
                        style={{ height: `${(bar.total / 12) * 150}px` }}
                      >
                        <div
                          style={{ flex: bar.green }}
                          className="bg-emerald-500/90 w-full"
                        />
                        <div
                          style={{ flex: bar.cyan }}
                          className="bg-cyan-400/90 w-full"
                        />
                        <div
                          style={{ flex: bar.purple }}
                          className="bg-purple-500/90 w-full"
                        />
                      </div>
                      <span className="text-[10px] text-gray-400 absolute -bottom-5">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold text-white mb-4">
                Upcoming Interviews
              </h2>
              <div className="space-y-4">
                {[
                  ["Uber - Round 2 (Technical)", "Tomorrow, Oct 18, 2:00 PM"],
                  ["Vercel - Round 1 (System Design)", "Oct 20, 10:00 AM"],
                  ["Razorpay - HR Sync", "Oct 23, 4:30 PM"],
                ].map(([title, time]) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-white">
                        {title}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        {time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold text-white mb-4">
                Applications by Job Type &amp; Source
              </h2>

              <div className="flex items-center gap-6 mb-6">
                <div className="relative w-24 h-24 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="5"
                      strokeDasharray="55 100"
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="5"
                      strokeDasharray="30 100"
                      strokeDashoffset="-55"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="5"
                      strokeDasharray="15 100"
                      strokeDashoffset="-85"
                    />
                  </svg>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                    <span className="text-gray-300">Remote (55%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                    <span className="text-gray-300">Hybrid (30%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-gray-300">Onsite (15%)</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[11px] text-gray-400 mb-2">
                  Job Sources
                </div>
                <div className="flex h-2 rounded-full overflow-hidden gap-0.5 mb-2">
                  <div className="w-[48%] bg-blue-500 rounded-l-full" />
                  <div className="w-[25%] bg-purple-500" />
                  <div className="w-[20%] bg-amber-400" />
                  <div className="w-[10%] bg-gray-300 rounded-r-full" />
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-gray-400">
                  <span>● LinkedIn (48%)</span>
                  <span>● Direct (25%)</span>
                  <span>● Referral (20%)</span>
                  <span>● GitHub (10%)</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold text-white mb-4">
                Follow-up Reminders
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/3 border border-white/10 flex items-start gap-2.5">
                  <Bell className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-white">
                      Follow up with Stripe
                    </div>
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      Applied 6 days ago
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/3 border border-white/10 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-white">
                      Thank you note to Uber
                    </div>
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      After Round 2
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
