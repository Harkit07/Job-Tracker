import React from "react";
import Skeleton from "react-loading-skeleton";

export default function AppLoading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white p-6 sm:p-8">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="space-y-2">
          <Skeleton width={220} height={28} />
          <Skeleton width={320} height={16} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} height={112} borderRadius={16} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-5">
            <Skeleton height={256} borderRadius={16} />
            <Skeleton height={288} borderRadius={16} />
          </div>
          <div className="lg:col-span-4 space-y-5">
            <Skeleton height={192} borderRadius={16} />
            <Skeleton height={224} borderRadius={16} />
          </div>
        </div>
      </div>
    </div>
  );
}
