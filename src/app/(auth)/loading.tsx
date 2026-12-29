import React from "react";
import Skeleton from "react-loading-skeleton";

export default function AuthLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5">
            <Skeleton circle width={36} height={36} />
            <Skeleton width={120} height={24} />
          </div>
          <Skeleton width={220} height={16} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
            <Skeleton height={144} borderRadius={12} />
            <Skeleton height={144} borderRadius={12} />
          </div>
          <div className="rounded-xl bg-white/[0.02] border border-white/10 p-5 max-w-md space-y-3">
            <Skeleton width="100%" height={12} />
            <Skeleton width="80%" height={12} />
            <Skeleton width={110} height={12} />
          </div>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} width={96} height={24} borderRadius={999} />
            ))}
          </div>
        </div>

        {/* Right Auth Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex flex-col items-center space-y-2 mb-6">
              <Skeleton circle width={24} height={24} />
              <Skeleton width={192} height={24} />
              <Skeleton width={256} height={12} />
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/[0.04]">
              <Skeleton height={32} borderRadius={8} />
              <Skeleton height={32} borderRadius={8} />
            </div>

            <div className="space-y-2.5">
              <Skeleton height={40} borderRadius={12} />
              <Skeleton height={40} borderRadius={12} />
            </div>

            <Skeleton width="100%" height={12} />

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Skeleton width={96} height={12} />
                <Skeleton height={40} borderRadius={12} />
              </div>
              <div className="space-y-1.5">
                <Skeleton width={80} height={12} />
                <Skeleton height={40} borderRadius={12} />
              </div>
              <Skeleton height={40} borderRadius={12} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
