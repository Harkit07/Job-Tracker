"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { ApplicationCard, ApplicationCardData } from "./Card";

interface ColumnProps {
  id: string;
  title: string;
  applications: ApplicationCardData[];
  onAddClick: (status: string) => void;
}

export function Column({ id, title, applications, onAddClick }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: {
      type: "Column",
      status: title,
    },
  });

  return (
    <div
      className={`flex flex-col w-full min-w-67.5 max-w-75 rounded-2xl bg-[#0b101d]/80 border transition-colors ${
        isOver ? "border-blue-500/50 bg-blue-950/10" : "border-white/10"
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold text-white">{title}</h3>
          <span className="text-xs text-gray-500">({applications.length})</span>
        </div>

        <button
          type="button"
          onClick={() => onAddClick(title)}
          className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          aria-label={`Add application to ${title}`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Droppable / Sortable Area */}
      <div
        ref={setNodeRef}
        className="flex-1 p-3 space-y-3 overflow-y-auto min-h-105"
      >
        <SortableContext
          items={applications.map((app) => app.id)}
          strategy={verticalListSortingStrategy}
        >
          {applications.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </SortableContext>

        {applications.length === 0 && (
          <div className="h-32 rounded-xl border border-dashed border-white/10 flex items-center justify-center text-xs text-gray-500">
            Drop applications here
          </div>
        )}
      </div>
    </div>
  );
}
