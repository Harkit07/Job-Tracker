"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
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
  Pencil,
  Trash2,
} from "lucide-react";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import {
  createApplication,
  updateApplication,
  deleteApplication,
  moveApplication,
} from "@/actions/application.actions";
import type { ApplicationInput } from "@/lib/validators/application";

type StatusType = "Wishlist" | "Applied" | "Interview" | "Offer" | "Rejected";

export interface BoardCard {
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
  applicationDate?: string;
  salaryMin?: number;
  salaryMax?: number;
  jobUrl?: string;
  jobType?: "Remote" | "Hybrid" | "Onsite";
  notes?: string;
  followUpDate?: string;
}

const COLUMNS: StatusType[] = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export function BoardContent({ cards }: { cards: BoardCard[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [view, setView] = useState<"kanban" | "list">("kanban");
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [jobTypeFilter, setJobTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<BoardCard | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<string>("Applied");

  const openAddModal = (status = "Applied") => {
    setEditingCard(null);
    setDefaultStatus(status);
    setIsFormOpen(true);
  };

  const openEditModal = (card: BoardCard) => {
    setEditingCard(card);
    setIsFormOpen(true);
  };

  const handleSubmitApplication = async (data: ApplicationInput) => {
    if (editingCard) {
      await updateApplication(editingCard.id, data);
    } else {
      await createApplication(data);
    }
    router.refresh();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this application?")) return;
    await deleteApplication(id);
    router.refresh();
  };

  const handleQuickMove = async (card: BoardCard, nextStatus: StatusType) => {
    await moveApplication({ id: card.id, status: nextStatus, position: 1000 });
    router.refresh();
  };

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return cards.filter((card) => {
      const matchesSearch =
        !q ||
        card.company.toLowerCase().includes(q) ||
        card.role.toLowerCase().includes(q) ||
        (card.location ?? "").toLowerCase().includes(q) ||
        (card.note ?? "").toLowerCase().includes(q) ||
        (card.salary ?? "").toLowerCase().includes(q) ||
        card.tags.some((t) => t.toLowerCase().includes(q));

      const matchesJobType =
        jobTypeFilter === "All Types" ||
        card.tags.some((t) => t.toLowerCase() === jobTypeFilter.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || card.status === statusFilter;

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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Application Board
            </h1>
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

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => openAddModal("Applied")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]"
            >
              <Plus className="w-3.5 h-3.5" /> Add Application
            </button>

            <a
              href="/api/export"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-200"
            >
              <Download className="w-3.5 h-3.5 text-gray-400" /> Export CSV
            </a>

            <div className="inline-flex items-center p-1 rounded-xl bg-white/4 border border-white/10 text-xs">
              <span className="px-2.5 text-gray-400">View:</span>
              <button
                onClick={() => setView("kanban")}
                className={`px-2.5 py-1 rounded-lg font-medium ${view === "kanban" ? "bg-[#1b253b] text-white" : "text-gray-400"}`}
              >
                Kanban
              </button>
              <button
                onClick={() => setView("list")}
                className={`px-2.5 py-1 rounded-lg font-medium ${view === "list" ? "bg-[#1b253b] text-white" : "text-gray-400"}`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  placeholder="Search company, role..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Job Type
              </label>
              <select
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200"
              >
                <option value="All Types">All Types</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200"
              >
                <option value="All">All</option>
                {COLUMNS.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-gray-400 mb-1.5">
                Source
              </label>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200"
              >
                <option value="All">All</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Referral">Referral</option>
                <option value="Direct">Direct</option>
                <option value="GitHub">GitHub</option>
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="text-gray-400">
                Showing{" "}
                <strong className="text-white">{filteredCards.length}</strong>{" "}
                of <strong className="text-white">{cards.length}</strong>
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

        {/* Kanban / List */}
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
                      className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-3 space-y-3 min-h-[140px]">
                    {columnCards.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/10 p-4 text-center text-[11px] text-gray-500">
                        No applications
                      </div>
                    ) : (
                      columnCards.map((card) => (
                        <div
                          key={card.id}
                          className="rounded-xl border p-3.5 bg-[#111726]/90 border-white/10 hover:border-white/20"
                        >
                          <div className="flex items-start justify-between gap-2 mb-2.5">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0 ${card.logoBg}`}
                              >
                                {card.logoText}
                              </div>
                              <div className="min-w-0">
                                <Link
                                  href={`/applications/${card.id}`}
                                  className="text-xs font-semibold text-white truncate hover:underline block"
                                >
                                  {card.role}
                                </Link>
                                <div className="text-[11px] text-gray-400 truncate mt-0.5">
                                  {card.company}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openEditModal(card)}
                                className="p-1 text-gray-400 hover:text-white"
                                title="Edit"
                              >
                                <Pencil className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDelete(card.id)}
                                className="p-1 text-gray-400 hover:text-red-400"
                                title="Delete"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {card.salary && (
                            <div className="text-[11px] text-gray-300 mb-2">
                              {card.salary}
                            </div>
                          )}
                          {card.note && (
                            <div className="text-[11px] text-gray-400 mb-2 line-clamp-2">
                              {card.note}
                            </div>
                          )}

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

                          {card.nextInterview && (
                            <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/25 text-[10px] font-medium text-amber-300">
                              <Clock className="w-3 h-3" /> {card.nextInterview}
                            </div>
                          )}

                          <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-white/5">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" /> {card.footerText}
                            </span>
                            <select
                              value={card.status}
                              onChange={(e) =>
                                handleQuickMove(
                                  card,
                                  e.target.value as StatusType,
                                )
                              }
                              className="bg-transparent text-[10px] text-gray-400 border border-white/10 rounded px-1 py-0.5"
                            >
                              {COLUMNS.map((st) => (
                                <option
                                  key={st}
                                  value={st}
                                  className="bg-[#0b101d]"
                                >
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase text-gray-400">
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Job Type</th>
                  <th className="py-3 px-4">Salary</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {filteredCards.map((card) => (
                  <tr key={card.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-medium text-white">
                      {card.company}
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      <Link
                        href={`/applications/${card.id}`}
                        className="hover:underline"
                      >
                        {card.role}
                      </Link>
                    </td>
                    <td className="py-3 px-4">{card.status}</td>
                    <td className="py-3 px-4 text-gray-400">
                      {card.tags.join(", ")}
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      {card.salary ?? "—"}
                    </td>
                    <td className="py-3 px-4 flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(card)}
                        className="text-blue-400 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(card.id)}
                        className="text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ApplicationForm
        mode={editingCard ? "edit" : "create"}
        initialData={
          editingCard
            ? {
                id: editingCard.id,
                companyName: editingCard.company,
                jobTitle: editingCard.role,
                location: editingCard.location ?? "",
                jobType: editingCard.jobType ?? "Remote",
                status: editingCard.status,
                applicationDate:
                  editingCard.applicationDate ??
                  new Date().toISOString().split("T")[0]!,
                salaryMin: editingCard.salaryMin,
                salaryMax: editingCard.salaryMax,
                jobUrl: editingCard.jobUrl ?? "",
                source:
                  (editingCard.source as ApplicationInput["source"]) ??
                  "LinkedIn",
                followUpEnabled: true,
                followUpDate: editingCard.followUpDate ?? "",
                notes: editingCard.notes ?? "",
              }
            : undefined
        }
        isOpen={isFormOpen}
        defaultStatus={defaultStatus}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitApplication}
      />
    </div>
  );
}
