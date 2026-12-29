import React from "react";
import Skeleton from "react-loading-skeleton";

export default function ApplicationDetailLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        <Skeleton width={192} height={12} className="mb-4" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div className="flex items-start gap-3.5">
            <Skeleton width={44} height={44} borderRadius={12} />
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Skeleton width={208} height={24} />
                <Skeleton width={80} height={20} borderRadius={999} />
              </div>
              <Skeleton width={256} height={14} />
              <div className="flex gap-3 pt-1">
                <Skeleton width={112} height={14} />
                <Skeleton width={128} height={14} />
                <Skeleton width={144} height={14} />
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Skeleton width={144} height={36} borderRadius={12} />
            <Skeleton width={128} height={36} borderRadius={12} />
            <Skeleton width={96} height={36} borderRadius={12} />
            <Skeleton width={128} height={36} borderRadius={12} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
              <Skeleton width={160} height={16} />
              <Skeleton width="100%" height={14} />
              <Skeleton width="80%" height={14} />
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Skeleton width={144} height={14} />
                <Skeleton width={176} height={14} />
                <Skeleton width={128} height={14} />
                <Skeleton width={144} height={14} />
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
              <Skeleton width={176} height={16} className="mb-2" />
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white/[0.02] border border-white/10 p-4 space-y-2.5"
                >
                  <div className="flex justify-between">
                    <Skeleton width={176} height={16} />
                    <Skeleton width={112} height={14} />
                  </div>
                  <Skeleton width="75%" height={12} />
                  <Skeleton width={96} height={28} borderRadius={8} />
                </div>
              ))}
              <Skeleton height={40} borderRadius={12} />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <Skeleton width={176} height={16} className="mb-2" />
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} width={192} height={14} />
              ))}
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
              <Skeleton width={144} height={16} className="mb-2" />
              <Skeleton height={96} borderRadius={12} />
            </div>

            <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3 text-center">
              <Skeleton width={128} height={16} className="mx-auto" />
              <Skeleton width={160} height={20} className="mx-auto" />
              <Skeleton height={8} borderRadius={999} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
