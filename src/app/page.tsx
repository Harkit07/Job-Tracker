import React from "react";
import Link from "next/link";
import {
  Target,
  Rocket,
  ArrowRight,
  Star,
  Kanban,
  LineChart,
  CalendarClock,
  Search,
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Plus,
  MoreHorizontal,
  Bell,
  Sparkles,
  Database,
  ShieldCheck,
  Zap,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070913] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-size-[4rem_4rem] pointer-events-none" />
      <div className="fixed inset-0 bg-radial-gradient from-blue-600/10 via-transparent to-transparent pointer-events-none" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#070913]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Target className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">JobTracker</span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#tech" className="hover:text-white transition-colors">
              Tech Stack
            </a>
            <a href="#demo" className="hover:text-white transition-colors">
              Board Demo
            </a>
            <a href="#github" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href="#docs" className="hover:text-white transition-colors">
              Docs
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)]">
              View Live Demo (Sign in as Guest)
            </button>
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 transition-colors"
            >
              Sign In / Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Tech Stack Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/40 border border-blue-500/20 text-xs text-blue-300 mb-8">
          <Rocket className="w-3.5 h-3.5 text-blue-400" />
          <span>Next.js 14 App Router • PostgreSQL • Auth.js • Zod</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Track Every Job Application.
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-blue-100 to-blue-400">
            Land Your Next Role.
          </span>
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl mx-auto text-gray-400 text-base sm:text-lg mb-10 leading-relaxed">
          A production-grade, type-safe application tracker with drag-and-drop
          Kanban, live dashboard analytics, and automated follow-up reminders.
          Built for MCA students & developers.
        </p>

        {/* Hero Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)]">
            Explore Demo Account
            <ArrowRight className="w-4 h-4" />
          </button>

          <button className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition-colors">
            Sign Up - It's Free
          </button>

          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 transition-colors">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <div className="text-left">
              <div className="text-xs font-semibold leading-none">
                Star on GitHub
              </div>
              <div className="text-[10px] text-gray-400 leading-none mt-1">
                Source Code
              </div>
            </div>
          </button>
        </div>

        {/* Demo Credentials */}
        <p className="text-xs text-gray-500 mb-16">
          Demo credentials: demo@example.com / password123 • No credit card
          required
        </p>

        {/* Dashboard Mockup Container */}
        <div className="relative mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#0d111d] shadow-2xl overflow-hidden text-left">
          {/* Glow effect behind dashboard */}
          <div className="absolute -inset-1 bg-linear-to-r from-blue-600/20 to-purple-600/20 blur-xl -z-10" />

          {/* Mockup Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#090c15]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-medium text-gray-300 flex items-center gap-1.5 ml-2">
                <Target className="w-3.5 h-3.5 text-blue-400" /> JobTracker
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white/5 border border-white/10 rounded-md px-2.5 py-1 text-[10px] text-gray-400 flex items-center gap-1.5 w-40">
                <Search className="w-3 h-3" /> Search...
              </div>
              <div className="w-6 h-6 rounded-full bg-blue-600/30 border border-blue-500/40" />
            </div>
          </div>

          {/* Mockup Body */}
          <div className="grid grid-cols-12 min-h-105">
            {/* Sidebar */}
            <div className="col-span-2 border-r border-white/5 bg-[#090c15] p-3 hidden sm:block space-y-1">
              <div className="text-[10px] text-gray-500 uppercase font-semibold px-2 mb-2">
                Menu
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-blue-600/20 text-blue-400 text-xs font-medium">
                <Kanban className="w-3.5 h-3.5" /> Kanban
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded text-gray-400 hover:bg-white/5 text-xs">
                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded text-gray-400 hover:bg-white/5 text-xs">
                <FileText className="w-3.5 h-3.5" /> Resume
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded text-gray-400 hover:bg-white/5 text-xs">
                <CalendarClock className="w-3.5 h-3.5" /> Reminders
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded text-gray-400 hover:bg-white/5 text-xs mt-auto pt-24">
                <Settings className="w-3.5 h-3.5" /> Settings
              </div>
            </div>

            {/* Main Kanban Area */}
            <div className="col-span-10 p-4 bg-[#0b0e1a]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold">Kanban</h3>
                  <p className="text-[10px] text-gray-500">
                    Manage your job application pipeline
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 text-[10px] bg-white/5 border border-white/10 rounded text-gray-400">
                    Filter
                  </span>
                  <span className="px-2 py-1 text-[10px] bg-blue-600 rounded text-white flex items-center gap-1">
                    <Plus className="w-3 h-3" /> Add Job
                  </span>
                </div>
              </div>

              {/* Kanban Columns */}
              <div className="grid grid-cols-4 gap-3">
                {/* Column 1: Wishlist */}
                <div className="bg-white/2 border border-white/5 rounded-lg p-2 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 px-1">
                    <span>Wishlist</span>
                    <span className="bg-white/10 px-1.5 rounded text-[10px]">
                      4
                    </span>
                  </div>
                  {/* Cards */}
                  <div className="bg-[#131829] border border-white/10 rounded p-2 space-y-1.5">
                    <div className="text-xs font-medium text-gray-200">
                      Senior Frontend Engineer
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Google • Remote
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                        Full-time
                      </span>
                      <div className="w-4 h-4 rounded-full bg-gray-700" />
                    </div>
                  </div>
                  <div className="bg-[#131829] border border-white/10 rounded p-2 space-y-1.5">
                    <div className="text-xs font-medium text-gray-200">
                      React Developer
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Vercel • Remote
                    </div>
                  </div>
                </div>

                {/* Column 2: Applied */}
                <div className="bg-white/2 border border-white/5 rounded-lg p-2 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 px-1">
                    <span>Applied</span>
                    <span className="bg-white/10 px-1.5 rounded text-[10px]">
                      3
                    </span>
                  </div>
                  <div className="bg-[#131829] border border-white/10 rounded p-2 space-y-1.5">
                    <div className="text-xs font-medium text-gray-200">
                      Full Stack Developer
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Stripe • Hybrid
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-300">
                        Applied
                      </span>
                    </div>
                  </div>
                  <div className="bg-[#131829] border border-blue-500/40 ring-1 ring-blue-500/20 rounded p-2 space-y-1.5 shadow-lg">
                    <div className="text-xs font-medium text-gray-200">
                      Backend Engineer
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Linear • Remote
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-300">
                        In Review
                      </span>
                    </div>
                  </div>
                </div>

                {/* Column 3: Interview */}
                <div className="bg-white/2 border border-white/5 rounded-lg p-2 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 px-1">
                    <span>Interview</span>
                    <span className="bg-white/10 px-1.5 rounded text-[10px]">
                      2
                    </span>
                  </div>
                  <div className="bg-[#131829] border border-white/10 rounded p-2 space-y-1.5">
                    <div className="text-xs font-medium text-gray-200">
                      Frontend Engineer
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Next.js Corp
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">
                        Technical
                      </span>
                    </div>
                  </div>
                </div>

                {/* Column 4: Offer */}
                <div className="bg-white/2 border border-white/5 rounded-lg p-2 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 px-1">
                    <span>Offer</span>
                    <span className="bg-white/10 px-1.5 rounded text-[10px]">
                      1
                    </span>
                  </div>
                  <div className="bg-[#131829] border border-white/10 rounded p-2 space-y-1.5">
                    <div className="text-xs font-medium text-gray-200">
                      Software Engineer
                    </div>
                    <div className="text-[10px] text-gray-500">Acme Corp</div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        Offer
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Cards Section */}
      <section
        id="features"
        className="relative z-10 border-t border-white/5 bg-[#090c15]/60 py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-white/2 border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                <Kanban className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">
                Drag-and-Drop Kanban
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Optimistic UI updates with dnd-kit and fractional positioning in
                PostgreSQL.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-white/2 border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                <LineChart className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">
                Analytics & Funnel Charts
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Conversion funnel, weekly application velocity, and interview
                rates powered by Recharts.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-white/2 border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                <CalendarClock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">
                Interview & Reminder System
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Log interview rounds, notes, and receive automated follow-up
                alerts via Resend & Vercel Cron.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Tech Stack */}
      <footer className="relative z-10 border-t border-white/5 bg-[#05070e] py-10 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-gray-400 mb-6">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <span className="font-bold text-white">N</span> Next.js App Router
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <span className="bg-blue-500 text-white px-1 rounded text-[10px] font-bold">
                TS
              </span>{" "}
              TypeScript
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Database className="w-3.5 h-3.5 text-indigo-400" /> Prisma ORM
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Database className="w-3.5 h-3.5 text-blue-400" /> PostgreSQL
              (Neon)
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <span className="text-cyan-400 font-bold">~</span> Tailwind CSS
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Zap className="w-3.5 h-3.5 text-yellow-400" /> Vitest
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />{" "}
              Playwright
            </span>
          </div>
          <p className="text-xs text-gray-600">
            Created by <span className="text-gray-400">Harkit Singh</span> •
            Open Source Project
          </p>
        </div>
      </footer>
    </div>
  );
}
