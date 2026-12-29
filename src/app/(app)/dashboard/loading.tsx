import React from "react";
import Skeleton from "react-loading-skeleton";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Skeleton width={240} height={28} />
          <div className="flex gap-2.5">
            <Skeleton width={128} height={36} borderRadius={12} />
            <Skeleton width={144} height={36} borderRadius={12} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 h-28 flex flex-col justify-between"
            >
              <Skeleton width={128} height={14} />
              <div className="space-y-2">
                <Skeleton width={64} height={28} />
                <Skeleton width={96} height={12} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <Skeleton width={144} height={16} className="mb-2" />
              <Skeleton width={192} height={12} className="mb-6" />
              <div className="flex items-center justify-between gap-4 py-6 px-4">
                <Skeleton width={80} height={80} borderRadius={16} />
                <Skeleton width={80} height={112} borderRadius={16} />
                <Skeleton width={80} height={64} borderRadius={16} />
                <Skeleton width={64} height={40} borderRadius={16} />
                <Skeleton width={80} height={112} borderRadius={16} />
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
              <Skeleton width={144} height={16} className="mb-2" />
              <Skeleton width={208} height={12} className="mb-6" />
              <div className="h-48 flex items-end justify-around gap-4 pt-4">
                {[50, 80, 65, 100, 60, 40].map((h, i) => (
                  <Skeleton
                    key={i}
                    width={48}
                    height={`${h}%`}
                    borderRadius={6}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
              <Skeleton width={160} height={16} className="mb-2" />
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton circle width={8} height={8} />
                  <div className="space-y-1.5 flex-1">
                    <Skeleton width="85%" height={14} />
                    <Skeleton width="60%" height={12} />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
              <Skeleton width={192} height={16} className="mb-2" />
              <div className="flex items-center gap-6">
                <Skeleton circle width={96} height={96} />
                <div className="space-y-3 flex-1">
                  <Skeleton width={112} height={12} />
                  <Skeleton width={96} height={12} />
                  <Skeleton width={96} height={12} />
                </div>
              </div>
              <Skeleton height={8} borderRadius={999} />
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <Skeleton width={160} height={16} className="mb-2" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton height={64} borderRadius={12} />
                <Skeleton height={64} borderRadius={12} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
