import { Suspense } from "react";
import { connection } from "next/server";
import { getDashboardStats } from "@/lib/stats";
import {
  Briefcase,
  MessageSquare,
  Users,
  Gift,
  Calendar,
  Download,
  Bell,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060913]" />}>
      <DashboardData />
    </Suspense>
  );
}

async function DashboardData() {
  await connection();
  const stats = await getDashboardStats();

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Dashboard &amp; Analytics</h1>
          <a
            href="/api/export"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </a>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
              <Briefcase className="w-3.5 h-3.5 text-blue-400" /> Total
              Applications
            </div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </div>

          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />{" "}
              Response Rate
            </div>
            <div className="text-2xl font-bold">{stats.responseRate}%</div>
          </div>

          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
              <Users className="w-3.5 h-3.5 text-purple-400" /> Interview Rate
            </div>
            <div className="text-2xl font-bold">{stats.interviewRate}%</div>
          </div>

          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
              <Gift className="w-3.5 h-3.5 text-emerald-400" /> Offers Received
            </div>
            <div className="text-2xl font-bold">{stats.offersCount}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Funnel & Weekly Activity */}
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-4">Application Funnel</h2>
              <div className="grid grid-cols-5 gap-3 text-center">
                {[
                  {
                    label: "Wishlist",
                    count: stats.byStatus.Wishlist,
                    color: "bg-emerald-500",
                  },
                  {
                    label: "Applied",
                    count: stats.byStatus.Applied,
                    color: "bg-purple-500",
                  },
                  {
                    label: "Interview",
                    count: stats.byStatus.Interview,
                    color: "bg-cyan-400",
                  },
                  {
                    label: "Offer",
                    count: stats.byStatus.Offer,
                    color: "bg-amber-400",
                  },
                  {
                    label: "Rejected",
                    count: stats.byStatus.Rejected,
                    color: "bg-red-500",
                  },
                ].map((stage) => (
                  <div key={stage.label} className="flex flex-col items-center">
                    <div className={`w-14 h-16 rounded-xl ${stage.color}`} />
                    <span className="text-[11px] text-gray-400 mt-2">
                      {stage.label}
                    </span>
                    <span className="text-sm font-bold">{stage.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-4">Weekly Activity</h2>
              <div className="flex items-end justify-around h-40 gap-3">
                {stats.weeks.map((w) => (
                  <div
                    key={w.label}
                    className="flex flex-col items-center gap-2 flex-1"
                  >
                    <span className="text-xs text-gray-300">{w.count}</span>
                    <div
                      className="w-10 bg-blue-500 rounded-t-md"
                      style={{
                        height: `${Math.max(12, (w.count / Math.max(1, stats.total)) * 140)}px`,
                      }}
                    />
                    <span className="text-[10px] text-gray-400">{w.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-4">
                Upcoming Interviews
              </h2>
              {stats.upcomingInterviews.length === 0 ? (
                <p className="text-xs text-gray-500">No upcoming interviews.</p>
              ) : (
                <div className="space-y-3">
                  {stats.upcomingInterviews.map((iv) => (
                    <div
                      key={iv.id}
                      className="flex items-start gap-2.5 text-xs"
                    >
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5" />
                      <div>
                        <div className="font-medium text-white">
                          {iv.application.company} - {iv.roundName}
                        </div>
                        <div className="text-[11px] text-gray-400">
                          {iv.scheduledAt.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-3">Job Types</h2>
              <div className="space-y-2 text-xs text-gray-300">
                <div className="flex justify-between">
                  <span>Remote</span>
                  <strong>{stats.byJobType.Remote}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Hybrid</span>
                  <strong>{stats.byJobType.Hybrid}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Onsite</span>
                  <strong>{stats.byJobType.Onsite}</strong>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <h2 className="text-sm font-semibold mb-3">Sources</h2>
              <div className="space-y-2 text-xs text-gray-300">
                <div className="flex justify-between">
                  <span>LinkedIn</span>
                  <strong>{stats.bySource.LinkedIn}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Direct</span>
                  <strong>{stats.bySource.Direct}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Referral</span>
                  <strong>{stats.bySource.Referral}</strong>
                </div>
                <div className="flex justify-between">
                  <span>GitHub</span>
                  <strong>{stats.bySource.GitHub}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
