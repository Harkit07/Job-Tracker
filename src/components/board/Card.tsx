"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Clock, Calendar, Users, ArrowUpRight } from "lucide-react";

export interface ApplicationCardData {
  id: string;
  company: string;
  role: string;
  salary?: string;
  jobType: "Remote" | "Hybrid" | "Onsite" | "Full-time";
  status: "Wishlist" | "Applied" | "Interview" | "Offer" | "Rejected";
  addedAt: string;
  interviewCount: number;
  nextInterview?: string;
  position: number;
  avatarColor?: string;
  initials?: string;
  isHighlighted?: boolean;
  note?: string;
}

interface CardProps {
  application: ApplicationCardData;
  isOverlay?: boolean;
}

export function ApplicationCard({ application, isOverlay = false }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: application.id,
    data: {
      type: "Application",
      application,
    },
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging && !isOverlay ? 0.35 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group relative rounded-xl bg-[#111726]/90 border p-3.5 cursor-grab active:cursor-grabbing transition-colors select-none ${
        application.isHighlighted
          ? "border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.08)]"
          : "border-white/10 hover:border-white/20"
      } ${isOverlay ? "shadow-2xl ring-2 ring-blue-500/50 rotate-2 scale-[1.02]" : ""}`}
    >
      {/* Top Row: Company Avatar + Role */}
      <div className="flex items-start gap-2.5 mb-2.5">
        <div
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
            application.avatarColor ||
            "bg-black text-white border border-white/15"
          }`}
        >
          {application.initials || application.company.slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-semibold text-white truncate leading-tight">
            {application.role}
          </h4>
          <p className="text-[11px] text-gray-400 truncate mt-0.5">
            {application.company}
          </p>
        </div>
        <button
          type="button"
          className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white transition-opacity"
          aria-label="Open details"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Salary / Note */}
      {application.salary && (
        <div className="text-[11px] font-medium text-gray-300 mb-2">
          {application.salary}
        </div>
      )}

      {application.note && (
        <p className="text-[11px] text-gray-400 leading-relaxed mb-2.5 line-clamp-2">
          {application.note}
        </p>
      )}

      {/* Badges: Job Type / Mode */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-300">
          {application.jobType}
        </span>
        {application.interviewCount > 0 && (
          <span className="px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/20 text-[10px] text-blue-300">
            {application.interviewCount} rounds
          </span>
        )}
      </div>

      {/* Next Interview Chip */}
      {application.nextInterview && (
        <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-[10px] font-medium text-amber-300">
          <Clock className="w-3 h-3" />
          {application.nextInterview}
        </div>
      )}

      {/* Footer: Added Date & Follow-up count */}
      <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-white/5">
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3 text-gray-500" />
          {application.addedAt}
        </span>

        <span className="flex items-center gap-1">
          <Users className="w-3 h-3 text-gray-500" />
          {application.interviewCount}
        </span>
      </div>
    </div>
  );
}
