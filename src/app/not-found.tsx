"use client";

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#060913] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="flex items-start gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">
              404 — Page Not Found
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Application Not Found
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 mb-8" />

        {/* Broken Link Illustration */}
        <div className="flex justify-center mb-8">
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Radar rings */}
            <div className="absolute inset-0 rounded-full border border-white/5" />
            <div className="absolute inset-3 rounded-full border border-white/5" />
            <div className="absolute inset-6 rounded-full border border-white/5" />
            {/* Crosshair lines */}
            <div className="absolute w-full h-px bg-white/5" />
            <div className="absolute h-full w-px bg-white/5" />
            
            {/* Broken chain icon */}
            <svg
              className="w-12 h-12 text-gray-400 relative z-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              <line x1="2" y1="2" x2="22" y2="22" />
            </svg>
          </div>
        </div>

        {/* Message */}
        <p className="text-center text-xs text-gray-400 leading-relaxed mb-6 max-w-xs mx-auto">
          The application or page you are looking for doesn&apos;t exist, has been deleted, or belongs to another user.
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <Link
            href="/board"
            className="px-4 py-2 rounded-lg bg-white text-gray-900 hover:bg-gray-100 text-xs font-semibold transition-colors"
          >
            Back to Board
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Try Again / Refresh
          </button>
        </div>

        <div className="border-t border-white/5 pt-4 text-center">
          <p className="text-[10px] text-gray-500 font-mono">
            Error code: APPLICATION_NOT_FOUND • Scoped to user: Harkit Singh
          </p>
        </div>
      </div>
    </div>
  );
}