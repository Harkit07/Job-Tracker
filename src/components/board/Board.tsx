"use client";

import React, { useOptimistic, useState, useTransition, useMemo } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { Filter, Download, Plus, Search } from "lucide-react";
import { Column } from "./Column";
import { ApplicationCard, ApplicationCardData } from "./Card";
import { ViewToggle } from "./ViewToggle";

const COLUMNS = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
] as const;

const INITIAL_APPLICATIONS: ApplicationCardData[] = [
  {
    id: "app-1",
    company: "Vercel",
    role: "Frontend Engineer",
    salary: "$120k–$140k",
    jobType: "Remote",
    status: "Wishlist",
    addedAt: "Added 2 days ago",
    interviewCount: 0,
    position: 1000,
    initials: "▲",
    avatarColor: "bg-black text-white",
  },
  {
    id: "app-2",
    company: "Neon",
    role: "Software Engineer",
    salary: "$100k–$120k",
    jobType: "Remote",
    status: "Wishlist",
    addedAt: "Added 5 days ago",
    interviewCount: 1,
    position: 2000,
    initials: "N",
    avatarColor: "bg-emerald-950 text-emerald-400 border-emerald-500/30",
  },
  {
    id: "app-3",
    company: "Stripe",
    role: "Next.js Developer",
    salary: "$130k",
    jobType: "Hybrid",
    status: "Applied",
    addedAt: "Applied Oct 12",
    interviewCount: 0,
    position: 1000,
    initials: "S",
    avatarColor: "bg-indigo-600 text-white",
  },
  {
    id: "app-4",
    company: "Razorpay",
    role: "Software Engineer",
    salary: "$130k",
    jobType: "Onsite",
    status: "Applied",
    addedAt: "Applied Oct 10",
    interviewCount: 0,
    position: 2000,
    initials: "R",
    avatarColor: "bg-blue-600 text-white",
  },
  {
    id: "app-5",
    company: "Uber",
    role: "Software Engineer I",
    jobType: "Onsite",
    status: "Interview",
    addedAt: "Applied Oct 04",
    interviewCount: 2,
    nextInterview: "Tomorrow 2:00 PM",
    position: 1000,
    initials: "U",
    avatarColor: "bg-black text-white",
    isHighlighted: true,
    note: "Round 2: Technical • Oct 18",
  },
  {
    id: "app-6",
    company: "Vercel",
    role: "Full Stack Engineer",
    salary: "Offer received: $135k",
    jobType: "Remote",
    status: "Offer",
    addedAt: "Offer received",
    interviewCount: 3,
    nextInterview: "Reviewing details",
    position: 1000,
    initials: "▲",
    avatarColor: "bg-black text-white",
  },
];

// Fractional positioning helper (PostgreSQL numeric/decimal strategy)
function computePosition(
  items: ApplicationCardData[],
  activeId: string,
  overId: string,
): number {
  const sorted = [...items].sort((a, b) => a.position - b.position);
  const overIndex = sorted.findIndex((item) => item.id === overId);
  if (overIndex === -1) return 1000;

  const prev = sorted[overIndex - 1]?.position ?? 0;
  const next =
    sorted[overIndex + 1]?.position ??
    (sorted[overIndex]?.position ?? 1000) + 2000;

  return (prev + next) / 2;
}

export default function Board() {
  const [applications, setApplications] =
    useState<ApplicationCardData[]>(INITIAL_APPLICATIONS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Optimistic state for immediate UI feedback
  const [optimisticApplications, addOptimisticMove] = useOptimistic(
    applications,
    (
      current: ApplicationCardData[],
      move: { id: string; newStatus: string; newPosition: number },
    ) =>
      current.map((app) =>
        app.id === move.id
          ? {
              ...app,
              status: move.newStatus as ApplicationCardData["status"],
              position: move.newPosition,
            }
          : app,
      ),
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Prevents accidental clicks from triggering drag
      },
    }),
  );

  const activeApplication = useMemo(
    () => optimisticApplications.find((app) => app.id === activeId) || null,
    [activeId, optimisticApplications],
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeIdStr = String(active.id);
    const overIdStr = String(over.id);

    if (activeIdStr === overIdStr) return;

    const activeApp = optimisticApplications.find((a) => a.id === activeIdStr);
    if (!activeApp) return;

    // Check if dragging over a column directly
    const isOverColumn = COLUMNS.includes(
      overIdStr as (typeof COLUMNS)[number],
    );
    const overApp = optimisticApplications.find((a) => a.id === overIdStr);
    const targetStatus = isOverColumn ? overIdStr : overApp?.status;

    if (targetStatus && activeApp.status !== targetStatus) {
      // Optimistically move into new column while hovering
      setApplications((prev) =>
        prev.map((app) =>
          app.id === activeIdStr
            ? { ...app, status: targetStatus as ApplicationCardData["status"] }
            : app,
        ),
      );
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeIdStr = String(active.id);
    const overIdStr = String(over.id);

    const activeApp = applications.find((a) => a.id === activeIdStr);
    if (!activeApp) return;

    const isOverColumn = COLUMNS.includes(
      overIdStr as (typeof COLUMNS)[number],
    );
    const overApp = applications.find((a) => a.id === overIdStr);
    const targetStatus = (
      isOverColumn ? overIdStr : overApp?.status
    ) as ApplicationCardData["status"];

    const columnApps = applications
      .filter((a) => a.status === targetStatus)
      .sort((a, b) => a.position - b.position);

    const newPosition = computePosition(columnApps, activeIdStr, overIdStr);

    // Trigger Optimistic UI + Server Action transition
    startTransition(async () => {
      addOptimisticMove({
        id: activeIdStr,
        newStatus: targetStatus,
        newPosition,
      });

      // Simulate / call Server Action: moveApplication({ id, status, position })
      await new Promise((resolve) => setTimeout(resolve, 250));

      setApplications((prev) =>
        prev.map((app) =>
          app.id === activeIdStr
            ? { ...app, status: targetStatus, position: newPosition }
            : app,
        ),
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#060913] text-white p-6 sm:p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Application Board
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                Total: {optimisticApplications.length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                Applied:{" "}
                {
                  optimisticApplications.filter((a) => a.status === "Applied")
                    .length
                }
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                Interviews:{" "}
                {
                  optimisticApplications.filter((a) => a.status === "Interview")
                    .length
                }
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                Offers:{" "}
                {
                  optimisticApplications.filter((a) => a.status === "Offer")
                    .length
                }
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]">
              <Plus className="w-3.5 h-3.5" />
              Add Application
            </button>
            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-gray-200">
              <Filter className="w-3.5 h-3.5" />
              Filters
            </button>
            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-gray-200">
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <ViewToggle />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-2xl bg-[#0b101d]/80 border border-white/10 mb-6">
          <div>
            <label className="block text-[11px] text-gray-400 mb-1">
              Search
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search company or role..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-gray-400 mb-1">
              Job Type
            </label>
            <select className="w-full px-3 py-2 rounded-xl bg-[#0e1424] border border-white/10 text-xs text-gray-200 focus:outline-none">
              <option>All Types</option>
              <option>Remote</option>
              <option>Hybrid</option>
              <option>Onsite</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-gray-400 mb-1">
              Status
            </label>
            <select className="w-full px-3 py-2 rounded-xl bg-[#0e1424] border border-white/10 text-xs text-gray-200 focus:outline-none">
              <option>All</option>
              {COLUMNS.map((col) => (
                <option key={col}>{col}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-gray-400 mb-1">
              Source
            </label>
            <select className="w-full px-3 py-2 rounded-xl bg-[#0e1424] border border-white/10 text-xs text-gray-200 focus:outline-none">
              <option>All</option>
              <option>LinkedIn</option>
              <option>Referral</option>
              <option>Direct</option>
            </select>
          </div>
        </div>

        {/* Kanban Board with DndContext */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 overflow-x-auto pb-6">
            {COLUMNS.map((status) => {
              const columnApps = optimisticApplications
                .filter((app) => app.status === status)
                .sort((a, b) => a.position - b.position);

              return (
                <Column
                  key={status}
                  id={status}
                  title={status}
                  applications={columnApps}
                  onAddClick={(preselectedStatus) => {
                    console.log("Open modal with status:", preselectedStatus);
                  }}
                />
              );
            })}
          </div>

          {/* DragOverlay renders the floating card while dragging */}
          <DragOverlay>
            {activeApplication ? (
              <ApplicationCard application={activeApplication} isOverlay />
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}
