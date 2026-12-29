"use client";

import React, { useState } from "react";
import { X, Calendar, Check, Loader2, Upload } from "lucide-react";
import {
  ApplicationInput,
  applicationSchema,
} from "@/lib/validators/application";

interface ApplicationFormProps {
  mode?: "create" | "edit";
  initialData?: Partial<ApplicationInput> & { id?: string };
  defaultStatus?: string;
  isOpen?: boolean;
  onClose: () => void;
  onSubmit: (data: ApplicationInput) => Promise<void>;
}

const DEFAULTS: ApplicationInput = {
  companyName: "",
  jobTitle: "",
  location: "",
  jobType: "Remote",
  status: "Applied",
  applicationDate: new Date().toISOString().split("T")[0]!,
  salaryMin: undefined,
  salaryMax: undefined,
  jobUrl: "",
  source: "LinkedIn",
  followUpEnabled: true,
  followUpDate: "",
  notes: "",
  resumeText: "",
  resumeFileName: "",
};

export function ApplicationForm({
  mode = "create",
  initialData,
  defaultStatus,
  isOpen = true,
  onClose,
  onSubmit,
}: ApplicationFormProps) {
  const [form, setForm] = useState<ApplicationInput>(() => ({
    ...DEFAULTS,
    ...(defaultStatus
      ? { status: defaultStatus as ApplicationInput["status"] }
      : {}),
    ...initialData,
  }));
  const [errors, setErrors] = useState<
    Partial<Record<keyof ApplicationInput, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const update = <K extends keyof ApplicationInput>(
    key: K,
    value: ApplicationInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    update("resumeFileName", file.name);

    if (
      file.type === "text/plain" ||
      file.name.endsWith(".md") ||
      file.name.endsWith(".txt")
    ) {
      const text = await file.text();
      update("resumeText", text.slice(0, 4000));
      update(
        "notes",
        `${form.notes ? form.notes + "\n" : ""}[Imported CV: ${file.name}]\n${text.slice(0, 800)}`,
      );
    } else {
      // For PDF/DOCX store file name and prompt user note; browser reads binary safely
      update("resumeText", `Uploaded CV file: ${file.name}`);
      update(
        "notes",
        `${form.notes ? form.notes + "\n" : ""}CV attached: ${file.name}`,
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = applicationSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof ApplicationInput, string>> = {};
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ApplicationInput | undefined;
        if (field) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(parsed.data);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-4 overflow-y-auto">
      <div className="relative w-full max-w-[760px] rounded-2xl bg-[#111827] border border-white/10 shadow-2xl text-white my-8">
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-semibold">
              {mode === "edit" ? "Edit Application" : "Add New Application"}
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Track a job opportunity. All fields are type-safe and validated.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Company Name *
              </label>
              <span className="block text-[11px] text-gray-400 mb-1.5">
                e.g. Vercel
              </span>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => update("companyName", e.target.value)}
                placeholder="Vercel"
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              />
              {errors.companyName && (
                <p className="text-[10px] text-red-400 mt-1">
                  {errors.companyName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Job Title / Role *
              </label>
              <span className="block text-[11px] text-gray-400 mb-1.5">
                e.g. Software Engineer
              </span>
              <input
                type="text"
                value={form.jobTitle}
                onChange={(e) => update("jobTitle", e.target.value)}
                placeholder="Software Engineer - Next.js"
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              />
              {errors.jobTitle && (
                <p className="text-[10px] text-red-400 mt-1">
                  {errors.jobTitle}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Location
              </label>
              <input
                type="text"
                value={form.location ?? ""}
                onChange={(e) => update("location", e.target.value)}
                placeholder="San Francisco, CA / Remote"
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Job Type *
              </label>
              <select
                value={form.jobType}
                onChange={(e) =>
                  update(
                    "jobType",
                    e.target.value as ApplicationInput["jobType"],
                  )
                }
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Status *
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  update("status", e.target.value as ApplicationInput["status"])
                }
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              >
                <option value="Wishlist">Wishlist</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-2">
                Application Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={form.applicationDate}
                  onChange={(e) => update("applicationDate", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white [color-scheme:dark]"
                />
                <Calendar className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Salary Range (Min)
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-gray-400">$</span>
                <input
                  type="number"
                  value={form.salaryMin ?? ""}
                  onChange={(e) =>
                    update(
                      "salaryMin",
                      e.target.value ? Number(e.target.value) : undefined,
                    )
                  }
                  className="w-full pl-6 pr-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Salary Range (Max)
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-gray-400">$</span>
                <input
                  type="number"
                  value={form.salaryMax ?? ""}
                  onChange={(e) =>
                    update(
                      "salaryMax",
                      e.target.value ? Number(e.target.value) : undefined,
                    )
                  }
                  className="w-full pl-6 pr-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Job Post URL
              </label>
              <input
                type="url"
                value={form.jobUrl ?? ""}
                onChange={(e) => update("jobUrl", e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white mb-0.5">
                Source
              </label>
              <select
                value={form.source}
                onChange={(e) =>
                  update("source", e.target.value as ApplicationInput["source"])
                }
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Referral">Referral</option>
                <option value="Direct">Direct</option>
                <option value="GitHub">GitHub</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-white mb-1">
                Import CV / Resume
              </label>
              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200 cursor-pointer hover:bg-white/10">
                <Upload className="w-3.5 h-3.5" />
                {form.resumeFileName
                  ? form.resumeFileName
                  : "Upload CV (.txt, .md, .pdf)"}
                <input
                  type="file"
                  accept=".txt,.md,.pdf,.doc,.docx"
                  onChange={handleCvUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-white mb-1.5">
                Follow-up Reminder Date
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    update("followUpEnabled", !form.followUpEnabled)
                  }
                  className={`w-8 h-4 rounded-full p-0.5 transition-colors ${form.followUpEnabled ? "bg-blue-600" : "bg-white/20"}`}
                >
                  <div
                    className={`w-3 h-3 rounded-full bg-white transition-transform ${form.followUpEnabled ? "translate-x-4" : "translate-x-0"}`}
                  />
                </button>
                <input
                  type="date"
                  value={form.followUpDate ?? ""}
                  onChange={(e) => update("followUpDate", e.target.value)}
                  className="px-3 py-1 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-white mb-0.5">
                Notes / Job Description
              </label>
              <textarea
                rows={3}
                value={form.notes ?? ""}
                onChange={(e) => update("notes", e.target.value)}
                placeholder="Key skills, contact person, interview notes..."
                className="w-full px-3 py-2 rounded-lg bg-[#161f30] border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-[#0d1424]/60 rounded-b-2xl">
            <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zod validation active</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
              >
                {isSubmitting && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                )}
                {mode === "edit" ? "Save Changes" : "Add Application"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
