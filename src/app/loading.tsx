import React from "react";
import Skeleton from "react-loading-skeleton";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#070913] text-white p-6 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 border-b border-white/5 mb-16">
          <div className="flex items-center gap-2">
            <Skeleton width={32} height={32} borderRadius={8} />
            <Skeleton width={110} height={20} />
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Skeleton width={64} height={16} />
            <Skeleton width={80} height={16} />
            <Skeleton width={60} height={16} />
            <Skeleton width={50} height={16} />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton width={112} height={36} borderRadius={8} />
            <Skeleton width={140} height={36} borderRadius={8} />
          </div>
        </div>

        <div className="flex flex-col items-center text-center space-y-5 mb-16">
          <Skeleton width={280} height={28} borderRadius={999} />
          <Skeleton width={640} height={48} />
          <Skeleton width={480} height={48} />
          <Skeleton width={520} height={20} />
          <div className="flex gap-4 pt-4">
            <Skeleton width={176} height={48} borderRadius={12} />
            <Skeleton width={140} height={48} borderRadius={12} />
            <Skeleton width={160} height={48} borderRadius={12} />
          </div>
        </div>

        <div className="max-w-5xl mx-auto rounded-2xl border border-white/10 bg-[#0d111d] p-5 h-[420px]">
          <Skeleton height="100%" borderRadius={12} />
        </div>
      </div>
    </div>
  );
}
