"use client";

import React, { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Users,
  Plus,
  Filter,
  CalendarDays,
  Video,
  FileText,
  Pencil,
  Check,
  AlertTriangle,
} from "lucide-react";

export default function InterviewsPage() {
  const [checklist, setChecklist] = useState([
    {
      id: 1,
      text: "Review Next.js Server Actions & App Router patterns",
      checked: true,
    },
    {
      id: 2,
      text: "Study PostgreSQL query optimization & Prisma transactions",
      checked: true,
    },
    {
      id: 3,
      text: "Practice system design: rate limiting & caching",
      checked: false,
    },
    { id: 4, text: "Prepare 3 questions for interviewer", checked: false },
  ]);

  const toggleCheck = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-350 mx-auto">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Interviews Schedule
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Track, prepare, and log your upcoming and past interview rounds
          </p>
        </div>

        {/* Top Summary & Actions Bar */}
        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 px-4 py-3 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Left Stats */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-gray-300">
              <Calendar className="w-3.5 h-3.5 text-blue-400" />
              Upcoming: <strong className="text-white">3</strong>
            </span>
            <span className="flex items-center gap-1.5 text-gray-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Completed: <strong className="text-white">8</strong>
            </span>
            <span className="flex items-center gap-1.5 text-gray-300">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              Offers Pending: <strong className="text-white">2</strong>
            </span>
          </div>

          {/* Right Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors">
              <Plus className="w-3.5 h-3.5" />
              Schedule Interview
            </button>

            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-200 transition-colors">
              <Filter className="w-3.5 h-3.5 text-gray-400" />
              Filter: All Rounds / Upcoming / Completed
            </button>

            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-200 transition-colors">
              <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
              Calendar View toggle
            </button>
          </div>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Upcoming Interviews Section */}
            <div>
              <h2 className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase mb-3">
                Upcoming Interviews
              </h2>

              <div className="space-y-4">
                {/* Card 1: Uber */}
                <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">
                    Uber — Software Engineer I
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium text-[11px]">
                      Round 2: Technical / Coding
                    </span>
                    <span className="text-gray-400 text-[11px]">
                      • Tomorrow, Oct 18 • 2:00 PM - 3:00 PM
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium text-[10px]">
                      In 24 hours
                    </span>
                  </div>

                  <div className="text-xs text-gray-400 mb-3">
                    Interviewer: Alex Smith (Engineering Manager) • Remote
                    (Zoom)
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-4 text-xs mb-4">
                    <button className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition-colors">
                      <Video className="w-3.5 h-3.5" />
                      Join Zoom Link
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition-colors">
                      <FileText className="w-3.5 h-3.5" />
                      Preparation Notes
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                      <Check className="w-3.5 h-3.5" />
                      Mark Completed
                    </button>
                  </div>

                  {/* Prep Tags */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="text-gray-500">Prep Tags:</span>
                    {[
                      "System Design",
                      "Next.js architecture",
                      "DSA: Graphs",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card 2: Vercel */}
                <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">
                    Vercel — TypeScript Engineer
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium text-[11px]">
                      Round 1: System Design
                    </span>
                    <span className="text-gray-400 text-[11px]">
                      • Oct 20 • 10:00 AM
                    </span>
                  </div>

                  <div className="text-xs text-gray-400 mb-3">
                    Interviewer: Sarah Connor • Remote (Google Meet)
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <button className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition-colors">
                      <Video className="w-3.5 h-3.5" />
                      Meet Link
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition-colors">
                      <FileText className="w-3.5 h-3.5" />
                      View Notes
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                  </div>
                </div>

                {/* Card 3: Razorpay */}
                <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">
                    Razorpay — Full Stack Developer
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium text-[11px]">
                      Round 3: HR &amp; Culture Fit
                    </span>
                    <span className="text-gray-400 text-[11px]">
                      • Oct 23 • 4:30 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Past Interviews Section */}
            <div>
              <h2 className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase mb-3">
                Past Interviews (Completed)
              </h2>

              <div className="space-y-4">
                {/* Past Card 1: Stripe */}
                <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">
                    Stripe — Next.js Developer
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium text-[11px]">
                      Round 1: Initial Screen
                    </span>
                    <span className="text-gray-400 text-[11px]">
                      • Oct 12 •
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium text-[10px]">
                      Completed
                    </span>
                  </div>

                  <p className="text-xs text-gray-400">
                    Passed to next stage • feedback: strong Next.js &amp;
                    TypeScript knowledge.
                  </p>
                </div>

                {/* Past Card 2: Airbnb */}
                <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">
                    Airbnb — Frontend Dev
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium text-[11px]">
                      Round 1: Technical Coding
                    </span>
                    <span className="text-gray-400 text-[11px]">
                      • Oct 08 •
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium text-[10px]">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Interview Prep Checklist */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold text-white mb-4">
                Interview Prep Checklist
              </h2>

              <div className="space-y-3">
                {checklist.map((item) => (
                  <label
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className="flex items-start gap-2.5 cursor-pointer group"
                  >
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                        item.checked
                          ? "bg-blue-600 border-blue-500 text-white"
                          : "bg-white/3 border-white/20 group-hover:border-white/40"
                      }`}
                    >
                      {item.checked && <Check className="w-3 h-3 stroke-3" />}
                    </div>
                    <span
                      className={`text-xs leading-relaxed transition-colors ${
                        item.checked ? "text-gray-200" : "text-gray-400"
                      }`}
                    >
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Recent Interview Notes */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold text-white mb-3">
                Recent Interview Notes
              </h2>

              <div className="space-y-2.5 text-xs text-gray-300 leading-relaxed">
                <p>
                  Uber: Focus on dnd-kit optimistic UI logic and MCA project.
                </p>
                <p>
                  Stripe: Explaining fractional positioning helper in
                  PostgreSQL.
                </p>
              </div>
            </div>

            {/* Follow-up Reminders */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold text-white mb-3.5">
                Follow-up Reminders
              </h2>

              <div className="space-y-3 text-xs text-gray-300">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Send thank-you email to Sarah at Vercel (Oct 20)</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Follow up with Uber recruiter post-interview</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
