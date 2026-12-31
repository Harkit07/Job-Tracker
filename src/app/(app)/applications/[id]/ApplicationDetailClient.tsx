"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, RefreshCw, Trash2, Plus } from "lucide-react";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { InterviewForm } from "@/components/forms/InterviewForm";
import {
  deleteApplication,
  updateApplication,
} from "@/actions/application.actions";
import { createInterview } from "@/actions/interview.actions";
import type { ApplicationInput } from "@/lib/validators/application";

const STATUSES = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
] as const;

export function ApplicationDetailClient({
  app,
}: {
  app: {
    id: string;
    company: string;
    role: string;
    location: string | null;
    jobType: string;
    status: string;
    salaryMin: number | null;
    salaryMax: number | null;
    jobUrl: string | null;
    source: string;
    notes: string | null;
    appliedAt: string;
    followUpEnabled: boolean;
    followUpDate: string | null;
  };
}) {
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [interviewOpen, setInterviewOpen] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Delete this application?")) return;
    await deleteApplication(app.id);
    router.push("/board");
  };

  const handleStatusChange = async (status: string) => {
    const current = app;
    await updateApplication(app.id, {
      companyName: current.company,
      jobTitle: current.role,
      location: current.location ?? "",
      jobType: current.jobType as ApplicationInput["jobType"],
      status: status as ApplicationInput["status"],
      applicationDate: current.appliedAt.split("T")[0]!,
      salaryMin: current.salaryMin ?? undefined,
      salaryMax: current.salaryMax ?? undefined,
      jobUrl: current.jobUrl ?? "",
      source: current.source as ApplicationInput["source"],
      followUpEnabled: current.followUpEnabled,
      followUpDate: current.followUpDate
        ? current.followUpDate.split("T")[0]!
        : "",
      notes: current.notes ?? "",
    });
    router.refresh();
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setEditOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/4 border border-white/10 text-xs text-gray-200 hover:bg-white/8"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit Application
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/4 border border-white/10 text-xs text-gray-200">
          <RefreshCw className="w-3.5 h-3.5" />
          <select
            value={app.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="bg-transparent outline-none text-xs"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s} className="bg-[#0b101d]">
                {s}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleDelete}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 hover:bg-red-500/20"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </button>
      </div>

      <ApplicationForm
        mode="edit"
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        initialData={{
          id: app.id,
          companyName: app.company,
          jobTitle: app.role,
          location: app.location ?? "",
          jobType: app.jobType as ApplicationInput["jobType"],
          status: app.status as ApplicationInput["status"],
          applicationDate: app.appliedAt.split("T")[0]!,
          salaryMin: app.salaryMin ?? undefined,
          salaryMax: app.salaryMax ?? undefined,
          jobUrl: app.jobUrl ?? "",
          source: app.source as ApplicationInput["source"],
          followUpEnabled: app.followUpEnabled,
          followUpDate: app.followUpDate ? app.followUpDate.split("T")[0]! : "",
          notes: app.notes ?? "",
        }}
        onSubmit={async (data) => {
          await updateApplication(app.id, data);
          router.refresh();
        }}
      />

      <button
        onClick={() => setInterviewOpen(true)}
        className="w-full py-2.5 rounded-xl border border-dashed border-white/15 text-xs text-gray-300 hover:border-white/30 inline-flex items-center justify-center gap-1.5"
      >
        <Plus className="w-3.5 h-3.5" /> Add Interview Round
      </button>

      <InterviewForm
        applications={[{ id: app.id, company: app.company, role: app.role }]}
        defaultApplicationId={app.id}
        isOpen={interviewOpen}
        onClose={() => setInterviewOpen(false)}
        onSubmit={async (data) => {
          await createInterview(data);
          router.refresh();
        }}
      />
    </>
  );
}
