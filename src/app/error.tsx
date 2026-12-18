"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#060913] text-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">
              Something went wrong
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Application Error
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 mb-6" />

        <p className="text-center text-xs text-gray-400 leading-relaxed mb-6 max-w-xs mx-auto">
          An unexpected error occurred while loading this application view. Please try refreshing or return to the board.
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <Link
            href="/board"
            className="px-4 py-2 rounded-lg bg-white text-gray-900 hover:bg-gray-100 text-xs font-semibold transition-colors"
          >
            Back to Board
          </Link>
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Try Again
          </button>
        </div>

        <div className="border-t border-white/5 pt-4 text-center">
          <p className="text-[10px] text-gray-500 font-mono">
            Error digest: {error.digest || 'UNKNOWN_ERROR'} • Scoped to user: Harkit Singh
          </p>
        </div>
      </div>
    </div>
  );
}