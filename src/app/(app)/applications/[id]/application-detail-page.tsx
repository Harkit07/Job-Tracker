import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  Pencil,
  RefreshCw,
  Trash2,
  ArrowLeft,
  DollarSign,
  Calendar,
  Tag,
  Link2,
  CheckCircle2,
  Circle,
  Video,
  Plus,
} from "lucide-react";

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });

type Props = { params: Promise<{ id: string }> };

export default function ApplicationDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060913]" />}>
      <ApplicationDetail params={params} />
    </Suspense>
  );
}

async function ApplicationDetail({ params }: Props) {
  const { id } = await params;
  await connection();
  const app = await prisma.jobApplication.findUnique({
    where: { id },
    include: { interviews: { orderBy: { scheduledAt: "asc" } } },
  });
  if (!app) notFound();

  const money = (n: number) => `$${n.toLocaleString("en-US")}`;
  const salary =
    app.salaryMin != null && app.salaryMax != null
      ? `${money(app.salaryMin)} - ${money(app.salaryMax)}`
      : "Not specified";
  const location = app.location || "Not specified";

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Breadcrumb */}
        <div className="text-[11px] text-gray-400 mb-4 flex items-center gap-1.5">
          <Link href="/board" className="hover:text-white">
            Applications
          </Link>
          <span>/</span>
          <span className="text-gray-300">{app.company}</span>
          <span>/</span>
          <span className="text-gray-300">{app.role}</span>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-black border border-white/15 flex items-center justify-center font-bold text-sm">
              {app.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-bold">{app.role}</h1>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-semibold text-amber-300">
                  {app.status.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                {app.company} • {location} ({app.jobType})
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-gray-400">
                <span className="inline-flex items-center gap-1">
                  <DollarSign className="w-3 h-3" /> {salary}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Applied{" "}
                  {formatDate(app.appliedAt)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Source: {app.source}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-gray-200">
              <Pencil className="w-3.5 h-3.5" /> Edit Application
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-gray-200">
              <RefreshCw className="w-3.5 h-3.5" /> Update Status
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400">
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            <Link
              href="/board"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-gray-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Board
            </Link>
          </div>
        </div>

        {/* 2-Column Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left */}
          <div className="lg:col-span-8 space-y-5">
            {/* Application Details */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-3">
                Application Details
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed mb-4 whitespace-pre-wrap">
                {app.notes || "No notes added."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
                <div>Salary: {salary}</div>
                <div>Location: {location}</div>
                <div className="flex items-center gap-1.5">
                  Job Link:
                  {app.jobUrl ? (
                    <a
                      href={app.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open job posting"
                    >
                      <Link2 className="w-3.5 h-3.5 text-blue-400" />
                    </a>
                  ) : (
                    " —"
                  )}
                </div>
                <div>Source: {app.source}</div>
              </div>
            </div>

            {/* Interviews Timeline */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <h2 className="text-sm font-semibold mb-2">
                Interviews Timeline
              </h2>

              {app.interviews.length === 0 && (
                <p className="text-[11px] text-gray-400">No interviews yet.</p>
              )}

              {app.interviews.map((interview) => (
                <div
                  key={interview.id}
                  className="rounded-xl bg-white/[0.02] border border-white/10 p-4"
                >
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="flex items-center gap-2 text-white">
                      {interview.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-blue-400" />
                      )}
                      {interview.roundName}
                    </span>
                    <span className="text-gray-400 text-[11px]">
                      {interview.completed ? "Completed" : "Scheduled"} •{" "}
                      {formatDate(interview.scheduledAt)}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-2">
                    {interview.interviewer &&
                      `Interviewer: ${interview.interviewer}. `}
                    {interview.prepNotes}
                  </p>
                  {interview.meetingUrl && (
                    <a
                      href={interview.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 px-2.5 py-1 rounded-lg bg-blue-600 text-[11px] font-medium text-white"
                    >
                      <Video className="w-3 h-3" /> Join Meeting
                    </a>
                  )}
                </div>
              ))}

              <button className="w-full py-2.5 rounded-xl border border-dashed border-white/15 text-xs text-gray-300 hover:border-white/30 inline-flex items-center justify-center gap-1.5">
                <Plus className="w-3.5 h-3.5" /> Add Interview Round
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-4 space-y-5">
            {/* Salary & Comp */}
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 text-center">
              <h2 className="text-sm font-semibold mb-3">Salary &amp; Comp</h2>
              <div className="text-sm font-bold text-white">{salary}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
