"use client";

import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { InterviewInput, interviewSchema } from "@/lib/validators/interview";

interface Props {
  applications: { id: string; company: string; role: string }[];
  defaultApplicationId?: string;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: InterviewInput) => Promise<void>;
}

export function InterviewForm({
  applications,
  defaultApplicationId,
  isOpen,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<InterviewInput>({
    applicationId: defaultApplicationId || applications[0]?.id || "",
    roundName: "Round 1: Technical",
    interviewer: "",
    scheduledAt: new Date().toISOString().slice(0, 16),
    meetingUrl: "",
    prepNotes: "",
    completed: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = interviewSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setLoading(true);
    try {
      await onSubmit(parsed.data);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="interview-modal fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="interview-dialog w-full max-w-md rounded-2xl bg-[#111827] border border-white/10 p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Schedule Interview</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && <p className="text-xs text-red-400 mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-gray-300 mb-1">
              Application *
            </label>
            <select
              value={form.applicationId}
              onChange={(e) =>
                setForm({ ...form, applicationId: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs"
            >
              {applications.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.company} — {a.role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-300 mb-1">
              Round Name *
            </label>
            <input
              type="text"
              value={form.roundName}
              onChange={(e) => setForm({ ...form, roundName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-300 mb-1">
              Interviewer
            </label>
            <input
              type="text"
              value={form.interviewer ?? ""}
              onChange={(e) =>
                setForm({ ...form, interviewer: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-300 mb-1">
              Scheduled At *
            </label>
            <input
              type="datetime-local"
              value={form.scheduledAt}
              onChange={(e) =>
                setForm({ ...form, scheduledAt: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs scheme-dark"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-300 mb-1">
              Meeting URL
            </label>
            <input
              type="url"
              value={form.meetingUrl ?? ""}
              onChange={(e) => setForm({ ...form, meetingUrl: e.target.value })}
              placeholder="https://zoom.us/..."
              className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-300 mb-1">
              Prep Notes
            </label>
            <textarea
              rows={2}
              value={form.prepNotes ?? ""}
              onChange={(e) => setForm({ ...form, prepNotes: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-1.5 rounded-lg bg-blue-600 text-xs font-semibold"
            >
              {loading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                "Save Interview"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
