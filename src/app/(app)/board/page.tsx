"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
  X,
} from "lucide-react";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { createApplication } from "@/actions/application.actions";
import type { ApplicationInput } from "@/lib/validators/application";

type StatusType = "Wishlist" | "Applied" | "Interview" | "Offer" | "Rejected";

interface BoardCard {
  id: string;
  company: string;
  role: string;
  location?: string;
  source?: string;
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
    location: "Remote",
    source: "LinkedIn",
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
    location: "Remote",
    source: "GitHub",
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
    location: "Remote",
    source: "Direct",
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
    location: "Hybrid",
    source: "Direct",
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
    location: "Bangalore, India",
    source: "LinkedIn",
    tags: ["Full-time", "Onsite"],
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
    location: "Hybrid",
    source: "Referral",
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
    location: "San Francisco, CA (Hybrid)",
    source: "Referral",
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
    location: "Remote",
    source: "LinkedIn",
    tags: ["Onsite", "Remote"],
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
    location: "Remote",
    source: "LinkedIn",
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
    location: "Remote",
    source: "LinkedIn",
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
    location: "Remote",
    source: "Direct",
    salary: "$125k",
    tags: ["Remote", "Full-time"],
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
    location: "Hybrid",
    source: "Direct",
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
    location: "Remote",
    source: "GitHub",
    tags: ["Full-time", "Remote"],
    status: "Rejected",
    footerType: "followup",
    followUpCount: 2,
    logoBg: "bg-slate-800 text-amber-400",
    logoText: "aws",
  },
];

const COLUMNS: StatusType[] = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

function BoardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [view, setView] = useState<"kanban" | "list">("kanban");
  const [cards, setCards] = useState<BoardCard[]>(INITIAL_CARDS);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [jobTypeFilter, setJobTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  // Sync if navbar navigates with ?q=...
  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState<string>("Applied");

  const openAddModal = (status = "Applied") => {
    setDefaultStatus(status);
    setIsFormOpen(true);
  };

  const handleAddApplication = async (data: ApplicationInput) => {
    try {
      await createApplication(data);
    } catch (err) {
      console.error("Failed to save application to DB:", err);
    }

    const newCard: BoardCard = {
      id: `local-${Date.now()}`,
      company: data.companyName,
      role: data.jobTitle,
      location: data.location || "Remote",
      source: data.source || "LinkedIn",
      salary:
        data.salaryMin && data.salaryMax
          ? `$${Math.round(data.salaryMin / 1000)}k-$${Math.round(data.salaryMax / 1000)}k`
          : undefined,
      tags: [data.jobType],
      status: data.status as StatusType,
      footerType: "applied",
      footerText: `Applied ${data.applicationDate}`,
      note: data.notes || undefined,
      logoBg: "bg-blue-600/20 text-blue-300 border border-blue-500/30",
      logoText: data.companyName.slice(0, 1).toUpperCase() || "•",
    };

    setCards((prev) => [newCard, ...prev]);
  };

  // Filtered cards based on search + dropdowns
  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return cards.filter((card) => {
      // 1. Text Search (company, role, location, note, salary, offerNote, tags)
      const matchesSearch =
        !q ||
        card.company.toLowerCase().includes(q) ||
        card.role.toLowerCase().includes(q) ||
        (card.location ?? "").toLowerCase().includes(q) ||
        (card.note ?? "").toLowerCase().includes(q) ||
        (card.offerNote ?? "").toLowerCase().includes(q) ||
        (card.salary ?? "").toLowerCase().includes(q) ||
        card.tags.some((t) => t.toLowerCase().includes(q));

      // 2. Job Type filter
      const matchesJobType =
        jobTypeFilter === "All Types" ||
        card.tags.some(
          (t) => t.toLowerCase() === jobTypeFilter.toLowerCase(),
        ) ||
        (card.location ?? "")
          .toLowerCase()
          .includes(jobTypeFilter.toLowerCase());

      // 3. Status filter
      const matchesStatus =
        statusFilter === "All" || card.status === statusFilter;

      // 4. Source filter
      const matchesSource =
        sourceFilter === "All" ||
        (card.source ?? "").toLowerCase() === sourceFilter.toLowerCase();

      return matchesSearch && matchesJobType && matchesStatus && matchesSource;
    });
  }, [cards, searchQuery, jobTypeFilter, statusFilter, sourceFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    jobTypeFilter !== "All Types" ||
    statusFilter !== "All" ||
    sourceFilter !== "All";

  const clearFilters = () => {
    setSearchQuery("");
    setJobTypeFilter("All Types");
    setStatusFilter("All");
    setSourceFilter("All");
    router.replace("/board");
  };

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
                Total: {filteredCards.length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Applied:{" "}
                {filteredCards.filter((c) => c.status === "Applied").length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Interviews:{" "}
                {filteredCards.filter((c) => c.status === "Interview").length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-300">
                Offers:{" "}
                {filteredCards.filter((c) => c.status === "Offer").length}
              </span>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => openAddModal("Applied")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors cursor-pointer"
            >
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search company, role, location, notes..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Job Type */}
            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Job Type
              </label>
              <div className="relative">
                <Calendar className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={jobTypeFilter}
                  onChange={(e) => setJobTypeFilter(e.target.value)}
                  className="w-full appearance-none pl-9 pr-8 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60"
                >
                  <option value="All Types">All Types</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                  <option value="Full-time">Full-time</option>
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
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full appearance-none pl-9 pr-8 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60"
                >
                  <option value="All">All</option>
                  {COLUMNS.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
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
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="w-full appearance-none pl-9 pr-8 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60"
                >
                  <option value="All">All</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Referral">Referral</option>
                  <option value="Direct">Direct</option>
                  <option value="GitHub">GitHub</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="text-gray-400">
                Showing{" "}
                <strong className="text-white">{filteredCards.length}</strong>{" "}
                of <strong className="text-white">{cards.length}</strong>{" "}
                applications
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* KANBAN VIEW */}
        {view === "kanban" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-start">
            {COLUMNS.map((colTitle) => {
              const columnCards = filteredCards.filter(
                (c) => c.status === colTitle,
              );

              return (
                <div
                  key={colTitle}
                  className="rounded-2xl bg-[#0b101d]/90 border border-white/10 flex flex-col overflow-hidden"
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5">
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-sm font-semibold text-white">
                        {colTitle}
                      </h2>
                      <span className="text-xs text-gray-500">
                        ({columnCards.length})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openAddModal(colTitle)}
                      aria-label={`Add to ${colTitle}`}
                      className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Column Cards */}
                  <div className="p-3 space-y-3 min-h-[140px]">
                    {columnCards.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/10 p-4 text-center text-[11px] text-gray-500">
                        No matching applications
                      </div>
                    ) : (
                      columnCards.map((card) => (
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
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase text-gray-400">
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Job Type</th>
                  <th className="py-3 px-4">Salary</th>
                  <th className="py-3 px-4">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {filteredCards.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-gray-500 text-xs"
                    >
                      No applications match your search.
                    </td>
                  </tr>
                ) : (
                  filteredCards.map((card) => (
                    <tr
                      key={card.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3 px-4 font-medium text-white flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold ${card.logoBg}`}
                        >
                          {card.logoText}
                        </span>
                        {card.company}
                      </td>
                      <td className="py-3 px-4 text-gray-300">{card.role}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-200">
                          {card.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-400">
                        {card.tags.join(", ")}
                      </td>
                      <td className="py-3 px-4 text-gray-300">
                        {card.salary ?? "—"}
                      </td>
                      <td className="py-3 px-4 text-gray-400">
                        {card.source ?? "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Application Modal */}
      <ApplicationForm
        mode="create"
        isOpen={isFormOpen}
        defaultStatus={defaultStatus}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleAddApplication}
      />
    </div>
  );
}

export default function ApplicationBoardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060913]" />}>
      <BoardContent />
    </Suspense>
  );
}
