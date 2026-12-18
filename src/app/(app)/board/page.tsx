"use client";

import React, { useState } from "react";
import {
  Search,
  Calendar,
  Globe,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Filter,
  Download,
  Clock,
  Users,
  Send,
} from "lucide-react";

type StatusType = "Wishlist" | "Applied" | "Interview" | "Offer" | "Rejected";

interface BoardCard {
  id: string;
  company: string;
  role: string;
  salary?: string;
  tags: string[];
  status: StatusType;
  footerType?: "added" | "applied" | "followup";
  footerText?: string;
  followUpCount?: number;
  note?: string;
  nextInterview?: string;
  offerNote?: string;
  logoBg: string;
  logoText: string;
  isHighlighted?: boolean;
  isDashed?: boolean;
}

const INITIAL_CARDS: BoardCard[] = [
  // WISHLIST
  {
    id: "w-1",
    company: "Vercel",
    role: "Frontend Engineer",
    salary: "$120k-$140k",
    tags: ["Remote", "Full-time"],
    status: "Wishlist",
    footerType: "added",
    footerText: "Added 2 days ago",
    logoBg: "bg-black text-white",
    logoText: "▲",
  },
  {
    id: "w-2",
    company: "Neon",
    role: "Software Engineer",
    salary: "$100k-$120k",
    tags: ["Remote"],
    status: "Wishlist",
    footerType: "followup",
    followUpCount: 1,
    logoBg: "bg-[#0f291e] text-emerald-400 border border-emerald-500/30",
    logoText: "N",
  },
  {
    id: "w-3",
    company: "Supabase",
    role: "Full-Stack Dev",
    tags: ["Remote"],
    status: "Wishlist",
    footerType: "followup",
    followUpCount: 0,
    logoBg: "bg-[#0f291e] text-emerald-400",
    logoText: "⚡",
  },

  // APPLIED
  {
    id: "a-1",
    company: "Stripe",
    role: "Next.js Developer",
    salary: "$130k",
    tags: ["Hybrid"],
    status: "Applied",
    footerType: "applied",
    footerText: "Applied Oct 12",
    logoBg: "bg-indigo-600 text-white",
    logoText: "S",
  },
  {
    id: "a-2",
    company: "Razorpay",
    role: "Software Engineer",
    tags: ["Full-time"],
    status: "Applied",
    footerType: "applied",
    footerText: "Applied Oct 10",
    logoBg: "bg-blue-600 text-white",
    logoText: "R",
  },
  {
    id: "a-3",
    company: "Canva",
    role: "Full Stack Dev",
    tags: ["Hybrid"],
    status: "Applied",
    footerType: "applied",
    footerText: "Applied Oct 08",
    logoBg: "bg-cyan-500 text-white",
    logoText: "C",
  },

  // INTERVIEW
  {
    id: "i-1",
    company: "Uber",
    role: "Software Engineer I",
    tags: ["Onsite"],
    status: "Interview",
    footerType: "followup",
    note: "Round 2: Technical • Oct 18",
    nextInterview: "Tomorrow 2:00 PM",
    followUpCount: 2,
    logoBg: "bg-black text-white",
    logoText: "U",
    isHighlighted: true,
    isDashed: true,
  },
  {
    id: "i-2",
    company: "Vercel",
    role: "TypeScript Engineer",
    tags: ["Onsite"],
    status: "Interview",
    footerType: "followup",
    note: "System Design • Oct 20",
    followUpCount: 2,
    logoBg: "bg-black text-white",
    logoText: "▲",
  },
  {
    id: "i-3",
    company: "Airbnb",
    role: "React Developer",
    tags: ["Remote"],
    status: "Interview",
    footerType: "followup",
    followUpCount: 1,
    logoBg: "bg-rose-500 text-white",
    logoText: "A",
  },

  // OFFER
  {
    id: "o-1",
    company: "Vercel",
    role: "Full Stack Engineer",
    tags: ["Remote"],
    status: "Offer",
    offerNote: "Offer received: $135k",
    nextInterview: "Reviewing details",
    logoBg: "bg-black text-white",
    logoText: "▲",
  },
  {
    id: "o-2",
    company: "Linear",
    role: "Frontend Dev",
    salary: "$125k",
    tags: ["Full-time"],
    status: "Offer",
    footerType: "followup",
    followUpCount: 2,
    logoBg: "bg-indigo-500 text-white",
    logoText: "L",
  },

  // REJECTED
  {
    id: "r-1",
    company: "Google",
    role: "Software Engineer",
    tags: ["Full-time", "Hybrid"],
    status: "Rejected",
    footerType: "followup",
    followUpCount: 0,
    logoBg: "bg-white text-blue-600",
    logoText: "G",
  },
  {
    id: "r-2",
    company: "AWS",
    role: "DevOps Intern",
    tags: ["Full-time"],
    status: "Rejected",
    footerType: "followup",
    followUpCount: 2,
    logoBg: "bg-slate-800 text-amber-400",
    logoText: "aws",
  },
];

const COLUMNS: { title: StatusType; count: number }[] = [
  { title: "Wishlist", count: 8 },
  { title: "Applied", count: 14 },
  { title: "Interview", count: 6 },
  { title: "Offer", count: 2 },
  { title: "Rejected", count: 12 },
];

export default function ApplicationBoardPage() {
  const [view, setView] = useState<"kanban" | "list">("kanban");

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1600px] mx-auto">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Application Board
            </h1>
            {/* Stat Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Total: 42
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Applied: 18
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Interviews: 6
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Offers: 2
              </span>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors">
              <Plus className="w-3.5 h-3.5" />
              Add Application
            </button>

            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-200 transition-colors">
              <Filter className="w-3.5 h-3.5 text-gray-400" />
              Filters
              <ChevronDown className="w-3 h-3 text-gray-400 ml-0.5" />
            </button>

            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-200 transition-colors">
              <Download className="w-3.5 h-3.5 text-gray-400" />
              Export CSV
            </button>

            {/* View Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl bg-white/4 border border-white/10 text-xs">
              <span className="px-2.5 text-gray-400">View:</span>
              <button
                onClick={() => setView("kanban")}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  view === "kanban"
                    ? "bg-[#1b253b] text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Kanban
              </button>
              <button
                onClick={() => setView("list")}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  view === "list"
                    ? "bg-[#1b253b] text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Search
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search company or role..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60"
                />
              </div>
            </div>

            {/* Job Type */}
            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Job Type
              </label>
              <div className="relative">
                <Calendar className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select className="w-full appearance-none pl-9 pr-8 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60">
                  <option>All Types</option>
                  <option>Remote</option>
                  <option>Hybrid</option>
                  <option>Onsite</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Status
              </label>
              <div className="relative">
                <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select className="w-full appearance-none pl-9 pr-8 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60">
                  <option>All</option>
                  {COLUMNS.map((c) => (
                    <option key={c.title}>{c.title}</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Source */}
            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Source
              </label>
              <div className="relative">
                <Globe className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select className="w-full appearance-none pl-9 pr-8 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60">
                  <option>All</option>
                  <option>LinkedIn</option>
                  <option>Referral</option>
                  <option>Direct</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Kanban Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-start">
          {COLUMNS.map((col) => {
            const cards = INITIAL_CARDS.filter((c) => c.status === col.title);

            return (
              <div
                key={col.title}
                className="rounded-2xl bg-[#0b101d]/90 border border-white/10 flex flex-col overflow-hidden"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5">
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-sm font-semibold text-white">
                      {col.title}
                    </h2>
                    <span className="text-xs text-gray-500">({col.count})</span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Add to ${col.title}`}
                    className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Column Cards */}
                <div className="p-3 space-y-3">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      className={`rounded-xl border p-3.5 transition-colors cursor-grab active:cursor-grabbing ${
                        card.isDashed
                          ? "border-dashed border-white/25 bg-[#131a2c]"
                          : "bg-[#111726]/90 border-white/10 hover:border-white/20"
                      }`}
                    >
                      {/* Top: Logo + Role + Company */}
                      <div className="flex items-start gap-2.5 mb-2.5">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0 ${card.logoBg}`}
                        >
                          {card.logoText}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            {card.role}
                          </div>
                          <div className="text-[11px] text-gray-400 truncate mt-0.5">
                            {card.company}
                          </div>
                        </div>
                      </div>

                      {/* Salary / Note / Offer */}
                      {card.salary && (
                        <div className="text-[11px] text-gray-300 mb-2">
                          {card.salary}
                        </div>
                      )}
                      {card.note && (
                        <div className="text-[11px] text-gray-400 mb-2">
                          {card.note}
                        </div>
                      )}
                      {card.offerNote && (
                        <div className="text-[11px] text-gray-400 mb-2">
                          {card.offerNote}
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-white/6 border border-white/10 text-[10px] text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Next Interview / Offer Chip */}
                      {card.nextInterview && (
                        <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/25 text-[10px] font-medium text-amber-300">
                          <Clock className="w-3 h-3" />
                          {card.nextInterview}
                        </div>
                      )}

                      {/* Footer */}
                      {card.footerType && (
                        <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1">
                          {card.footerType === "added" && (
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3 h-3 text-gray-500" />
                              {card.footerText}
                            </span>
                          )}

                          {card.footerType === "applied" && (
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-gray-500" />
                              {card.footerText}
                            </span>
                          )}

                          {card.footerType === "followup" && (
                            <div className="flex items-center justify-between w-full">
                              <span className="flex items-center gap-1.5">
                                <Send className="w-3 h-3 text-gray-500" />
                                Follow up
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3 text-gray-500" />
                                {card.followUpCount ?? 0}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
