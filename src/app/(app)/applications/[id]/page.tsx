import React from "react";
import Link from "next/link";
import {
  Pencil,
  RefreshCw,
  Trash2,
  ArrowLeft,
  DollarSign,
  Calendar,
  Tag,
  Link2,
  CheckCircle2,
  Circle,
  Video,
  Plus,
} from "lucide-react";

export default function ApplicationDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Breadcrumb */}
        <div className="text-[11px] text-gray-400 mb-4 flex items-center gap-1.5">
          <Link href="/applications" className="hover:text-white">
            Applications
          </Link>
          <span>/</span>
          <span className="text-gray-300">Uber</span>
          <span>/</span>
          <span className="text-gray-300">Software Engineer I</span>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-black border border-white/15 flex items-center justify-center font-bold text-sm">
              U
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-bold">Software Engineer I</h1>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-semibold text-amber-300">
                  INTERVIEW
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Uber • San Francisco, CA (Hybrid)
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-gray-400">
                <span className="inline-flex items-center gap-1">
                  <DollarSign className="w-3 h-3" /> $130k - $155k/yr
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Applied Oct 04, 2026
                </span>
                <span className="inline-flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Source: Referral (LinkedIn)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-gray-200">
              <Pencil className="w-3.5 h-3.5" /> Edit Application
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-gray-200">
              <RefreshCw className="w-3.5 h-3.5" /> Update Status
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400">
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            <Link
              href="/board"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-gray-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Board
            </Link>
          </div>
        </div>

        {/* 2-Column Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left */}
          <div className="lg:col-span-8 space-y-5">
            {/* Application Details */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-3">
                Application Details
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed mb-4">
                Job description notes: - 15 min helpdesk engineering experience.
                1 last SQL experience, con erysttatie, and Next.js strong
                candidate.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
                <div>Salary: $130k - $155k/yr</div>
                <div>Location: San Francisco, CA (Hybrid)</div>
                <div className="flex items-center gap-1.5">
                  Job Link: <Link2 className="w-3.5 h-3.5 text-blue-400" />
                </div>
                <div>Source: Referral (LinkedIn)</div>
                <div className="sm:col-span-2">
                  Interviewers: Jane Doe (Staff Engineer), Alex Smith (HM)
                </div>
              </div>
            </div>

            {/* Interviews Timeline */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <h2 className="text-sm font-semibold mb-2">
                Interviews Timeline
              </h2>

              <div className="rounded-xl bg-white/[0.02] border border-white/10 p-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="flex items-center gap-2 text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Round 1: Initial Screen
                  </span>
                  <span className="text-emerald-400 text-[11px]">
                    Completed Oct 08
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-2">
                  15 min call, talked about Next.js and SQL experience.
                  Feedback: Strong candidate.
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.02] border border-white/10 p-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="flex items-center gap-2 text-white">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    Round 2: Technical / Coding
                  </span>
                  <span className="text-gray-400 text-[11px]">
                    Scheduled • Oct 18, 2:00 PM
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-2">
                  Interviewer: Alex Smith. Notes: Focus on DSA, system
                  architecture, and dnd-kit state management.
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <button className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 text-[11px] font-medium text-white">
                    <Video className="w-3 h-3" /> Join Zoom
                  </button>
                  <button className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-gray-300">
                    Add Notes
                  </button>
                </div>
              </div>

              <button className="w-full py-2.5 rounded-xl border border-dashed border-white/15 text-xs text-gray-300 hover:border-white/30 inline-flex items-center justify-center gap-1.5">
                <Plus className="w-3.5 h-3.5" /> Add Interview Round
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-4 space-y-5">
            {/* Quick Reminders */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-3">
                Quick Reminders &amp; Tasks
              </h2>
              <div className="space-y-2.5 text-xs text-gray-300">
                {[
                  "Prepare system design case study",
                  "Follow up within 48 hours",
                  "Review DSA algorithms",
                ].map((task) => (
                  <div key={task} className="flex items-center gap-2.5">
                    <Circle className="w-3.5 h-3.5 text-gray-500" />
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes & Research */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-3">
                Notes &amp; Research
              </h2>
              <textarea
                rows={4}
                defaultValue="Uber Freight / Core engineering team. Uses Next.js and Go. Highlight MCA project and production-style Next.js architecture."
                className="w-full p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-gray-200"
              />
            </div>

            {/* Salary & Comp */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 text-center">
              <h2 className="text-sm font-semibold mb-3">Salary &amp; Comp</h2>
              <div className="text-sm font-bold text-white mb-3">
                $130,000 - $155,000
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 relative mb-3">
                <div className="absolute left-[35%] right-[25%] top-0 bottom-0 bg-blue-500 rounded-full" />
              </div>
              <p className="text-[10px] text-gray-400">
                Base: $140,000, Equity: $15,000, Bonus: 10%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
