"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  CheckCircle2,
  Eye,
  EyeOff,
  ArrowRight,
  Check
} from 'lucide-react';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('Password123!');
  const [agreeTerms, setAgreeTerms] = useState(false);

  return (
    <div className="min-h-screen bg-[#060913] text-white font-sans selection:bg-blue-500/30 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />

      {/* Ambient Blue Glows */}
      <div className="fixed top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative 4-Point Star */}
      <div className="fixed bottom-10 right-10 text-gray-600/40 pointer-events-none hidden lg:block">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
      </div>

      {/* Main Two-Column Container */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN: Branding & Value Prop */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          {/* Top Logo */}
          <Link href="/" className="flex items-center gap-2 mb-12 group">
            <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:bg-blue-600/30 transition-colors">
              <Compass className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold tracking-tight">JobTracker</span>
          </Link>

          {/* Skeleton Kanban Board Preview */}
          <div className="w-full max-w-md mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-slate-700/80" />
              <div className="h-2.5 w-28 bg-slate-700/60 rounded" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((col) => (
                <div
                  key={col}
                  className="bg-[#0d1220]/80 border border-white/10 rounded-xl p-2.5 space-y-2.5 shadow-lg backdrop-blur-sm"
                >
                  <div className="h-2 w-12 bg-slate-700/70 rounded mb-2" />
                  
                  <div className="bg-white/3 border border-white/5 rounded-lg p-2 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                      <div className="h-1.5 w-12 bg-slate-600/80 rounded" />
                    </div>
                    <div className="h-1.5 w-16 bg-slate-700/60 rounded" />
                  </div>

                  <div className="bg-white/3 border border-white/5 rounded-lg p-2 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                      <div className="h-1.5 w-14 bg-slate-600/80 rounded" />
                    </div>
                    <div className="h-1.5 w-10 bg-slate-700/60 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Heading & Feature Checklist */}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-5">
            Launch Your Career Search
          </h1>

          <ul className="space-y-3 mb-8 text-xs sm:text-sm text-gray-300">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Type-safe tracking powered by TypeScript & Prisma</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Interactive Kanban board & drag-and-drop workflow</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Automated follow-up reminders & daily cron summaries</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Analytics dashboard with application funnel & response rates</span>
            </li>
          </ul>

          {/* User Badge Card */}
          <div className="w-full max-w-sm bg-white/3 border border-white/10 rounded-xl p-3 flex items-center gap-3 mb-16 backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Harkit Singh"
              className="w-10 h-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <div className="text-xs font-semibold text-white">Harkit Singh</div>
              <div className="text-[11px] text-gray-400">
                Joined today • 0 applications added • Ready to track placement
              </div>
            </div>
          </div>

          {/* Bottom Quote */}
          <p className="text-xs sm:text-sm text-gray-400 max-w-md leading-relaxed">
            “The easiest way to ditch scattered spreadsheets during placement season.”
          </p>

        </div>

        {/* RIGHT COLUMN: Sign Up Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <Compass className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold text-lg tracking-tight">JobTracker</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1">
                Create an Account
              </h2>
              <p className="text-xs text-gray-400">
                Start tracking your job applications today
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-white/4 border border-white/5 mb-5">
              <Link
                href="/login"
                className="py-2 text-xs font-semibold rounded-lg text-gray-400 hover:text-white text-center transition-all"
              >
                Sign In
              </Link>
              <button
                type="button"
                className="py-2 text-xs font-semibold rounded-lg bg-[#161f33] text-white shadow-sm border border-white/10"
              >
                Create Account
              </button>
            </div>

            {/* OAuth Buttons */}
            <div className="space-y-2.5 mb-5">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Sign up with GitHub
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                </svg>
                Sign up with Google
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center mb-5">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-[#0b101d] px-3 text-[10px] font-semibold tracking-wider text-gray-500 uppercase absolute">
                or sign up with email
              </span>
            </div>

            {/* Form */}
            <form className="space-y-3.5" onSubmit={(e) => e.preventDefault()}>
              
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Harkit Singh"
                  defaultValue="Harkit Singh"
                  className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  placeholder="harkit@example.com"
                  defaultValue="harkit@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Password <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3 py-2 pr-9 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-[10px] text-gray-400">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3 h-3" /> At least 8 characters
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3 h-3" /> 1 number
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3 h-3" /> 1 special character
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Confirm Password <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    defaultValue="Password123!"
                    placeholder="••••••••••••"
                    className="w-full px-3 py-2 pr-9 rounded-xl bg-white/3 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                  >
                    {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-3.5 h-3.5 rounded bg-white/5 border-white/10 text-blue-600 focus:ring-0 focus:ring-offset-0"
                />
                <label htmlFor="terms" className="text-[11px] text-gray-400 cursor-pointer">
                  I agree to the{' '}
                  <a href="#terms" className="text-blue-400 hover:underline">Terms of Service</a>{' '}
                  and{' '}
                  <a href="#privacy" className="text-blue-400 hover:underline">Privacy Policy</a>
                </label>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-[0_0_25px_rgba(37,99,235,0.35)] mt-2"
              >
                Create Account
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-white/5 text-center space-y-1.5">
              <p className="text-xs text-gray-400">
                Already have an account?{' '}
                <Link href="/login" className="text-blue-400 hover:text-blue-300 font-medium">
                  Sign In
                </Link>
              </p>
              <p className="text-[10px] text-gray-500">
                Secure registration via Auth.js (NextAuth v5) & bcrypt hashing
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}