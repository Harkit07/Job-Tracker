"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LogIn
} from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#060913] text-white font-sans selection:bg-blue-500/30 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />

      {/* Ambient Blue Glows */}
      <div className="fixed top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative 4-Point Star */}
      <div className="fixed bottom-10 right-10 text-gray-600/40 pointer-events-none hidden lg:block">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
      </div>

      {/* Main Two-Column Container */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN: Branding & Feature Preview */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center lg:items-start mb-10">
            <Link href="/" className="flex items-center gap-2.5 mb-2 group">
              <div className="w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:bg-blue-600/30 transition-colors">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight">JobTracker</span>
            </Link>
            <p className="text-sm text-gray-400">
              Track your job search journey like a pro
            </p>
          </div>

          {/* Mockup Cards Area */}
          <div className="relative w-full max-w-md mx-auto lg:mx-0 mb-8">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full -z-10" />

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              
              {/* Left Mini Card: Applied -> Interview */}
              <div className="w-full sm:w-48 bg-[#0d1220]/90 border border-white/10 rounded-xl p-3.5 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-200 mb-3">
                  <span>Applied</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
                  <span>Interview</span>
                </div>
                
                <div className="bg-white/3 border border-white/5 rounded-lg p-3 mb-2.5 space-y-2 border-l-2 border-l-blue-500">
                  <div className="h-2 w-3/4 bg-gray-600/60 rounded" />
                  <div className="h-2 w-1/2 bg-gray-700/50 rounded" />
                  <div className="h-4 w-12 bg-white/10 rounded-full mt-2" />
                </div>

                <div className="bg-white/3 border border-white/5 rounded-lg p-3 space-y-2 border-l-2 border-l-purple-500">
                  <div className="h-2 w-4/5 bg-gray-600/60 rounded" />
                  <div className="h-2 w-2/3 bg-gray-700/50 rounded" />
                  <div className="h-4 w-14 bg-white/10 rounded-full mt-2" />
                </div>
              </div>

              {/* Right Mini Card: Analytics */}
              <div className="w-full sm:w-56 bg-[#0d1220]/90 border border-white/10 rounded-xl p-4 shadow-xl backdrop-blur-md">
                <div className="grid grid-cols-3 gap-2 mb-4 text-left">
                  <div>
                    <div className="text-lg font-bold text-white">42</div>
                    <div className="text-[10px] text-gray-400 leading-tight">Applications<br />tracked</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">6</div>
                    <div className="text-[10px] text-gray-400 leading-tight">Interviews<br />scheduled</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-emerald-400">+2</div>
                    <div className="text-[10px] text-gray-400 leading-tight">Offers</div>
                  </div>
                </div>

                <div className="h-20 flex items-end justify-between gap-1.5 pt-2 border-t border-white/5">
                  {[35, 55, 25, 85, 20, 40, 30, 90, 45, 85].map((height, i) => (
                    <div
                      key={i}
                      style={{ height: `${height}%` }}
                      className={`w-full rounded-t-sm ${
                        i === 3 || i === 7 || i === 9 ? 'bg-blue-500' : 'bg-slate-700/80'
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Quote Box */}
          <div className="w-full max-w-md bg-white/2 border border-white/10 rounded-xl p-5 mb-6 text-left backdrop-blur-sm">
            <p className="text-sm text-gray-300 leading-relaxed mb-3">
              “Built for students & job seekers aiming to streamline their placement search with type-safe, automated tracking.”
            </p>
            <p className="text-xs text-gray-500 font-medium">
              — MCA Placement Ready
            </p>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {['Kanban Board', 'Interview Timeline', 'Analytics Dashboard', 'Email Reminders'].map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/3 border border-white/10 text-[11px] text-gray-300"
              >
                <Check className="w-3 h-3 text-emerald-400" />
                {feature}
              </span>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Auth Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <Compass className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold text-lg tracking-tight">JobTracker</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold mb-1.5">
                Welcome to JobTracker
              </h1>
              <p className="text-xs sm:text-sm text-gray-400">
                Sign in to track your MCA placement & job applications
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-white/4 border border-white/5 mb-6">
              <button
                type="button"
                className="py-2 text-xs font-semibold rounded-lg bg-[#161f33] text-white shadow-sm border border-white/10"
              >
                Sign In
              </button>
              <Link
                href="/register"
                className="py-2 text-xs font-semibold rounded-lg text-gray-400 hover:text-white text-center transition-all"
              >
                Create Account
              </Link>
            </div>

            {/* OAuth Buttons */}
            <div className="space-y-2.5 mb-6">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Continue with GitHub
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                </svg>
                Continue with Google
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-[#0b101d] px-3 text-[10px] font-semibold tracking-wider text-gray-500 uppercase absolute">
                or continue with email
              </span>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. harkit@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-gray-300">
                    Password
                  </label>
                  <a
                    href="#forgot"
                    className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    defaultValue="password123"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-3.5 h-3.5 rounded bg-white/5 border-white/10 text-blue-600 focus:ring-0 focus:ring-offset-0"
                />
                <label htmlFor="remember" className="text-xs text-gray-400 cursor-pointer">
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-[0_0_25px_rgba(37,99,235,0.35)] mt-2"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In with Email
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-white/5 text-center space-y-2">
              <p className="text-xs text-gray-400">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-blue-400 hover:text-blue-300 font-medium">
                  Sign up
                </Link>
              </p>
              <p className="text-[10px] text-gray-500">
                Secure authentication powered by Auth.js & Next.js
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}