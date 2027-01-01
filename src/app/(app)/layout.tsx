"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Kanban,
  BarChart3,
  MessageSquare,
  Settings,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Board", href: "/board", icon: Kanban },
  { label: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { label: "Interviews", href: "/interviews", icon: MessageSquare },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [globalQuery, setGlobalQuery] = useState("");

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = globalQuery.trim();
    if (q) {
      router.push(`/board?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/board");
    }
  };

  return (
    <div className="min-h-screen bg-[#060913] text-white font-sans flex flex-col">
      {/* Top Navbar */}
      <header className="app-header sticky top-0 z-40 h-16 border-b border-white/10 bg-[#080c17]/90 backdrop-blur-md">
        <div className="app-header-inner max-w-[1600px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand + Search */}
          <div className="app-header-brand-search flex items-center gap-8">
            <Link
              href="/board"
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:bg-blue-600/30 transition-colors">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                </svg>
              </div>
              <span className="font-bold text-base tracking-tight text-white">
                JobTracker
              </span>
            </Link>

            {/* Global Search Form */}
            <form
              onSubmit={handleGlobalSearch}
              className="app-global-search hidden md:flex items-center relative w-64 lg:w-80"
            >
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search"
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/4 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
              />
            </form>
          </div>

          {/* Center: Navigation Links */}
          <nav className="app-nav hidden md:flex items-center h-full gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`app-nav-link relative h-full px-3.5 inline-flex items-center gap-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-blue-400"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="app-nav-active-indicator absolute bottom-0 left-2 right-2 h-0.5 bg-blue-500 rounded-t-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Notification + User Profile */}
          <div className="app-header-actions flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Bell className="w-4 h-4" />
            </button>

            <div className="app-header-divider h-6 w-px bg-white/10 hidden sm:block" />

            <Link href="/settings" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-white/15 bg-slate-800 shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Harkit Singh"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="app-profile-details hidden sm:block text-left leading-tight">
                <div className="text-xs font-semibold text-white group-hover:text-blue-400 transition-colors">
                  Harkit Singh
                </div>
                <div className="text-[10px] text-gray-400">
                  MCA Placement Search
                </div>
              </div>

              <ChevronDown className="app-profile-chevron w-3.5 h-3.5 text-gray-400 hidden sm:block" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="app-main flex-1">{children}</main>
    </div>
  );
}
