"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Plus } from "lucide-react";
import { deleteApplication } from "@/actions/application.actions";
import { InterviewForm } from "@/components/forms/InterviewForm";
import { createInterview } from "@/actions/interview.actions";

export function ApplicationDetailActions({
  applicationId,
  company,
  role,
}: {
  applicationId: string;
  company: string;
  role: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={async () => {
          if (!confirm("Delete this application?")) return;
          await deleteApplication(applicationId);
          router.push("/board");
        }}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400"
      >
        <Trash2 className="w-3.5 h-3.5" /> Delete
      </button>

      <button
        onClick={() => setOpen(true)}
        className="w-full py-2.5 rounded-xl border border-dashed border-white/15 text-xs text-gray-300 inline-flex items-center justify-center gap-1.5"
      >
        <Plus className="w-3.5 h-3.5" /> Add Interview Round
      </button>

      <InterviewForm
        applications={[{ id: applicationId, company, role }]}
        defaultApplicationId={applicationId}
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={async (data) => {
          await createInterview(data);
          router.refresh();
        }}
      />
    </>
  );
}
