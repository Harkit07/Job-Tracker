import React from "react";
import Skeleton from "react-loading-skeleton";

export default function SettingsLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="space-y-2 mb-6">
          <Skeleton width={140} height={28} />
          <Skeleton width={320} height={14} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 space-y-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} height={40} borderRadius={12} />
            ))}
          </aside>

          <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-2 gap-5">
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <Skeleton width={160} height={16} />
                <div className="flex gap-5">
                  <div className="flex flex-col items-center gap-2.5">
                    <Skeleton circle width={64} height={64} />
                    <Skeleton width={96} height={24} borderRadius={8} />
                  </div>
                  <div className="flex-1 space-y-3">
                    <Skeleton height={40} borderRadius={12} />
                    <Skeleton height={40} borderRadius={12} />
                    <Skeleton height={40} borderRadius={12} />
                    <Skeleton width={112} height={32} borderRadius={12} />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <Skeleton width={224} height={16} />
                <Skeleton height={40} borderRadius={12} />
                <Skeleton height={40} borderRadius={12} />
                <Skeleton height={40} borderRadius={12} />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <Skeleton width={208} height={16} />
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton
                      key={i}
                      width={64}
                      height={24}
                      borderRadius={999}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Skeleton height={40} borderRadius={12} />
                  <Skeleton height={40} borderRadius={12} />
                </div>
              </div>

              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <Skeleton width={144} height={16} />
                <Skeleton width={160} height={32} borderRadius={8} />
                <Skeleton width={144} height={32} borderRadius={8} />
              </div>

              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <Skeleton width={176} height={16} />
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Skeleton circle width={16} height={16} />
                      <div className="space-y-1">
                        <Skeleton width={112} height={14} />
                        <Skeleton width={160} height={10} />
                      </div>
                    </div>
                    <Skeleton width={80} height={28} borderRadius={8} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex gap-3">
          <Skeleton width={128} height={36} borderRadius={12} />
          <Skeleton width={96} height={36} borderRadius={12} />
        </div>
      </div>
    </div>
  );
}
