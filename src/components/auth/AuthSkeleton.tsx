import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function AuthSkeleton() {
  return (
    <div className="min-h-screen bg-[#060913] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Skeleton */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5">
            <Skeleton className="w-9 h-9 rounded-full" />
            <Skeleton className="h-6 w-32" />
          </div>

          <Skeleton className="h-4 w-56" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
            <Skeleton className="h-36 w-full" />
            <Skeleton className="h-36 w-full" />
          </div>

          <div className="rounded-xl bg-white/[0.02] border border-white/10 p-5 max-w-md space-y-3">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="h-3 w-28 mt-3" />
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-6 w-24 rounded-full" />
            ))}
          </div>
        </div>

        {/* Right Auth Card Skeleton */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex flex-col items-center space-y-2 mb-6">
              <Skeleton className="w-6 h-6 rounded-full" />
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-3 w-64" />
            </div>

            {/* Tabs Skeleton */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/[0.04]">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>

            {/* OAuth buttons Skeleton */}
            <div className="space-y-2.5">
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-full" />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <Skeleton className="h-3 w-32" />
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Inputs Skeleton */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-10 w-full" />
              </div>
              <Skeleton className="h-10 w-full bg-blue-600/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
