"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Plus, Trash2, Check } from "lucide-react";
import { InterviewForm } from "@/components/forms/InterviewForm";
import {
  createInterview,
  deleteInterview,
  toggleInterviewCompleted,
} from "@/actions/interview.actions";
import type { InterviewInput } from "@/lib/validators/interview";

interface InterviewRow {
  id: string;
  roundName: string;
  interviewer: string | null;
  scheduledAt: string;
  meetingUrl: string | null;
  prepNotes: string | null;
  completed: boolean;
  application: { id: string; company: string; role: string };
}

interface AppOption {
  id: string;
  company: string;
  role: string;
}

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState<InterviewRow[]>([]);
  const [apps, setApps] = useState<AppOption[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    const res = await fetch("/api/interviews");
    if (res.ok) {
      const data = await res.json();
      setInterviews(data.interviews);
      setApps(data.applications);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (input: InterviewInput) => {
    await createInterview(input);
    await loadData();
  };

  const upcoming = interviews.filter((i) => !i.completed);
  const past = interviews.filter((i) => i.completed);

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-350 mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Interviews Schedule</h1>
            <p className="text-xs text-gray-400 mt-1">
              Track, prepare, and log your upcoming and past interview rounds
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Schedule Interview
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-[11px] uppercase text-gray-400 mb-3">
              Upcoming Interviews ({upcoming.length})
            </h2>
            <div className="space-y-3">
              {upcoming.map((iv) => (
                <div
                  key={iv.id}
                  className="interview-card rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5"
                >
                  <div className="interview-card-content flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold">
                        {iv.application.company} — {iv.application.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-gray-400">
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-[11px]">
                          {iv.roundName}
                        </span>
                        <span>
                          • {new Date(iv.scheduledAt).toLocaleString()}
                        </span>
                      </div>
                      {iv.interviewer && (
                        <p className="text-xs text-gray-400 mt-1">
                          Interviewer: {iv.interviewer}
                        </p>
                      )}
                      {iv.prepNotes && (
                        <p className="text-xs text-gray-400 mt-1">
                          {iv.prepNotes}
                        </p>
                      )}
                    </div>
                    <div className="interview-actions flex items-center gap-2">
                      <button
                        onClick={async () => {
                          await toggleInterviewCompleted(iv.id, true);
                          loadData();
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs"
                      >
                        <Check className="w-3.5 h-3.5" /> Mark Completed
                      </button>
                      <button
                        onClick={async () => {
                          await deleteInterview(iv.id);
                          loadData();
                        }}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {upcoming.length === 0 && (
                <p className="text-xs text-gray-500">No upcoming interviews.</p>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] uppercase text-gray-400 mb-3">
              Past Interviews ({past.length})
            </h2>
            <div className="space-y-3">
              {past.map((iv) => (
                <div
                  key={iv.id}
                  className="interview-card past-interview-card rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 flex items-center justify-between"
                >
                  <div>
                    <h3 className="text-sm font-semibold">
                      {iv.application.company} — {iv.application.role}
                    </h3>
                    <div className="text-xs text-gray-400 mt-1">
                      {iv.roundName} •{" "}
                      {new Date(iv.scheduledAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px]">
                    <CheckCircle2 className="w-3 h-3" /> Completed
                  </span>
                </div>
              ))}
              {past.length === 0 && (
                <p className="text-xs text-gray-500">
                  No completed interviews yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <InterviewForm
        applications={apps}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreate}
      />
    </div>
  );
}
