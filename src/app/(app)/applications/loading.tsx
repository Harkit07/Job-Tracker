import React from "react";
import Skeleton from "react-loading-skeleton";

export default function ApplicationsListLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-2">
            <Skeleton width={208} height={28} />
            <Skeleton width={320} height={14} />
          </div>
          <div className="flex gap-2.5">
            <Skeleton width={144} height={36} borderRadius={12} />
            <Skeleton width={112} height={36} borderRadius={12} />
            <Skeleton width={128} height={36} borderRadius={12} />
          </div>
        </div>

        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} height={40} borderRadius={12} />
          ))}
        </div>

        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/10 flex justify-between">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} width={80} height={14} />
            ))}
          </div>
          {[1, 2, 3, 4, 5, 6].map((row) => (
            <div
              key={row}
              className="px-5 py-4 border-b border-white/5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2.5">
                <Skeleton width={24} height={24} borderRadius={4} />
                <Skeleton width={96} height={14} />
              </div>
              <Skeleton width={128} height={14} />
              <Skeleton width={80} height={20} borderRadius={999} />
              <Skeleton width={64} height={20} borderRadius={999} />
              <Skeleton width={80} height={14} />
              <div className="flex gap-2">
                <Skeleton width={16} height={16} />
                <Skeleton width={16} height={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
