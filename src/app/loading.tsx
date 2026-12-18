import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#060913] text-white p-6 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Navbar Skeleton */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5" />
            <div className="h-4 w-36 bg-white/5 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-7 w-20 bg-white/5 rounded-lg" />
            <div className="h-7 w-24 bg-white/5 rounded-lg" />
          </div>
        </div>

        {/* Filter Bar Skeleton */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3 flex-1">
            <div className="h-9 w-28 bg-white/3 border border-white/5 rounded-lg" />
            <div className="h-9 w-44 bg-white/3 border border-white/5 rounded-lg" />
          </div>
          <div className="h-9 w-28 bg-white/3 border border-white/5 rounded-lg" />
        </div>

        {/* Kanban Columns Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {['Wishlist', 'Applied', 'Interview'].map((col) => (
            <div
              key={col}
              className="bg-white/2 border border-white/5 rounded-xl p-4 space-y-4"
            >
              <div className="text-xs font-semibold text-gray-300 mb-2">
                {col}
              </div>

              {[1, 2, 3].map((card) => (
                <div
                  key={card}
                  className="bg-[#0d1220]/90 border border-white/10 rounded-xl p-4 space-y-3 animate-pulse"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded bg-white/10" />
                    <div className="h-3 w-32 bg-white/10 rounded" />
                  </div>
                  <div className="h-2.5 w-24 bg-white/5 rounded" />
                  <div className="flex items-center justify-between pt-2">
                    <div className="h-2 w-16 bg-white/5 rounded" />
                    <div className="h-5 w-12 bg-white/5 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}