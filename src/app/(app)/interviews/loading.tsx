import React from "react";
import Skeleton from "react-loading-skeleton";

export default function InterviewsLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="space-y-2 mb-6">
          <Skeleton width={220} height={28} />
          <Skeleton width={320} height={14} />
        </div>

        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 px-4 py-3 mb-6 flex items-center justify-between">
          <div className="flex gap-4">
            <Skeleton width={96} height={16} />
            <Skeleton width={96} height={16} />
            <Skeleton width={128} height={16} />
          </div>
          <div className="flex gap-2.5">
            <Skeleton width={144} height={36} borderRadius={12} />
            <Skeleton width={192} height={36} borderRadius={12} />
            <Skeleton width={144} height={36} borderRadius={12} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4">
              <Skeleton width={144} height={12} />
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3"
                >
                  <Skeleton width={220} height={20} />
                  <div className="flex gap-2.5">
                    <Skeleton width={160} height={20} borderRadius={999} />
                    <Skeleton width={128} height={20} />
                  </div>
                  <Skeleton width={256} height={14} />
                  <div className="flex gap-3 pt-2">
                    <Skeleton width={96} height={16} />
                    <Skeleton width={112} height={16} />
                    <Skeleton width={64} height={16} />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <Skeleton width={176} height={12} />
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-2.5"
                >
                  <Skeleton width={192} height={20} />
                  <div className="flex gap-2.5">
                    <Skeleton width={144} height={20} borderRadius={999} />
                    <Skeleton width={80} height={20} borderRadius={999} />
                  </div>
                  <Skeleton width={288} height={14} />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3.5">
              <Skeleton width={176} height={16} className="mb-2" />
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <Skeleton width={16} height={16} borderRadius={4} />
                  <Skeleton width="90%" height={14} />
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <Skeleton width={160} height={16} className="mb-2" />
              <Skeleton width="100%" height={14} />
              <Skeleton width="80%" height={14} />
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <Skeleton width={160} height={16} className="mb-2" />
              <Skeleton width="75%" height={14} />
              <Skeleton width="65%" height={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
