import React from "react";
import Skeleton from "react-loading-skeleton";

const COLUMNS = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];

export default function BoardLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div className="space-y-3">
            <Skeleton width={200} height={28} />
            <div className="flex gap-2">
              <Skeleton width={76} height={20} borderRadius={999} />
              <Skeleton width={76} height={20} borderRadius={999} />
              <Skeleton width={88} height={20} borderRadius={999} />
              <Skeleton width={76} height={20} borderRadius={999} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Skeleton width={144} height={36} borderRadius={12} />
            <Skeleton width={96} height={36} borderRadius={12} />
            <Skeleton width={112} height={36} borderRadius={12} />
            <Skeleton width={144} height={36} borderRadius={12} />
          </div>
        </div>

        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton width={64} height={12} />
                <Skeleton height={36} borderRadius={12} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-start">
          {COLUMNS.map((col) => (
            <div
              key={col}
              className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-3 space-y-3"
            >
              <div className="flex items-center justify-between px-1 py-1.5">
                <Skeleton width={96} height={16} />
                <Skeleton width={24} height={24} borderRadius={6} />
              </div>

              {[1, 2, 3].map((card) => (
                <div
                  key={card}
                  className="rounded-xl bg-[#111726]/90 border border-white/10 p-3.5 space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <Skeleton width={28} height={28} borderRadius={8} />
                    <div className="space-y-1.5 flex-1">
                      <Skeleton width="80%" height={12} />
                      <Skeleton width="50%" height={10} />
                    </div>
                  </div>
                  <Skeleton width={80} height={10} />
                  <div className="flex gap-1.5">
                    <Skeleton width={56} height={16} borderRadius={999} />
                    <Skeleton width={64} height={16} borderRadius={999} />
                  </div>
                  <Skeleton width={96} height={10} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
