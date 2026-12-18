"use client";

import React, { useState } from "react";
import {
  User,
  Sliders,
  Bell,
  Upload,
  RefreshCw,
  Lock,
  Download,
  Trash2,
  Mail,
} from "lucide-react";

const SETTINGS_TABS = [
  { id: "profile", label: "Profile & Account", icon: User },
  { id: "preferences", label: "Application Preferences", icon: Sliders },
  { id: "notifications", label: "Notifications & Reminders", icon: Bell },
  { id: "export", label: "Data Import / Export", icon: Upload },
  {
    id: "integrations",
    label: "Integrations (OAuth / Resend)",
    icon: RefreshCw,
  },
  { id: "security", label: "Security & Password", icon: Lock },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [emailReminders, setEmailReminders] = useState(true);
  const [dailySummary, setDailySummary] = useState(true);
  const [defaultColumns, setDefaultColumns] = useState([
    "Wishlist",
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
  ]);

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-350 mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Settings
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Manage your account, preferences, reminders, and database
            connections
          </p>
        </div>

        {/* Main Grid: Sidebar + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR TABS (3 cols) */}
          <aside className="lg:col-span-3 space-y-1">
            {SETTINGS_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all text-left ${
                    isActive
                      ? "bg-blue-600/15 border border-blue-500/40 text-blue-400"
                      : "text-gray-400 hover:text-white hover:bg-white/3 border border-transparent"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </aside>

          {/* RIGHT CONTENT AREA (9 cols) */}
          <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-2 gap-5">
            {/* LEFT SUB-COLUMN */}
            <div className="space-y-5">
              {/* Profile Information Card */}
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5">
                <h2 className="text-sm font-semibold text-white mb-4">
                  Profile Information
                </h2>

                <div className="flex flex-col sm:flex-row gap-5">
                  {/* Avatar Column */}
                  <div className="flex flex-col items-center gap-2.5 shrink-0">
                    <div className="w-16 h-16 rounded-full bg-[#1b253b] border border-white/10 flex items-center justify-center text-lg font-bold text-white">
                      HS
                    </div>
                    <button
                      type="button"
                      className="px-3 py-1 rounded-lg bg-white/4 hover:bg-white/8 border border-white/10 text-[10px] font-medium text-gray-300 transition-colors"
                    >
                      Change Avatar
                    </button>
                  </div>

                  {/* Form Fields */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Harkit Singh"
                        className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="harkit@example.com"
                        className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">
                        Role / Tag
                      </label>
                      <input
                        type="text"
                        defaultValue="MCA Student / Job Seeker"
                        className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-colors"
                      >
                        Save Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notifications & Follow-up Reminders Card */}
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <h2 className="text-sm font-semibold text-white">
                  Notifications &amp; Follow-up Reminders
                </h2>

                {/* Toggle 1: Email follow-up */}
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-white">
                        Email follow-up reminders
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Receive reminder email via Resend when applications
                        require follow-up
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEmailReminders(!emailReminders)}
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${
                        emailReminders ? "bg-blue-600" : "bg-white/15"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          emailReminders ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <select className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60">
                    <option>Reminder timing: 7 days after applying</option>
                    <option>Reminder timing: 3 days after applying</option>
                    <option>Reminder timing: 14 days after applying</option>
                  </select>
                </div>

                {/* Toggle 2: Daily Summary */}
                <div className="flex items-start justify-between gap-3 pt-1">
                  <div>
                    <div className="text-xs font-medium text-white">
                      Daily Summary
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Send brief morning digest of upcoming interviews
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDailySummary(!dailySummary)}
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${
                      dailySummary ? "bg-blue-600" : "bg-white/15"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        dailySummary ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Alert Email */}
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">
                    Email Address for Alerts
                  </label>
                  <input
                    type="email"
                    defaultValue="harkit@example.com"
                    className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500/60"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT SUB-COLUMN */}
            <div className="space-y-5">
              {/* Application Tracking Preferences */}
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <h2 className="text-sm font-semibold text-white">
                  Application Tracking Preferences
                </h2>

                <div>
                  <div className="text-[11px] text-gray-400 mb-2">
                    Default Status Columns
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {defaultColumns.map((col) => (
                      <span
                        key={col}
                        className="px-2.5 py-1 rounded-full bg-white/4 border border-white/10 text-[11px] text-gray-200"
                      >
                        {col}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">
                      Default Job Type
                    </label>
                    <select className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60">
                      <option>Remote</option>
                      <option>Hybrid</option>
                      <option>Onsite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">
                      Currency
                    </label>
                    <select className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-blue-500/60">
                      <option>USD ($)</option>
                      <option>INR (₹)</option>
                      <option>EUR (€)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Data & Backups */}
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
                <h2 className="text-sm font-semibold text-white">
                  Data &amp; Backups
                </h2>

                <div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-200 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-gray-400" />
                    Export All Data (CSV)
                  </button>
                  <p className="text-[11px] text-gray-400 mt-1.5">
                    Download all 42 applications, interviews, and history in CSV
                    format
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-xs font-medium text-red-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Account
                  </button>
                  <p className="text-[11px] text-gray-400 mt-1.5">
                    Permanently remove your account and all data
                  </p>
                </div>
              </div>

              {/* Integrations & OAuth */}
              <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
                <h2 className="text-sm font-semibold text-white">
                  Integrations &amp; OAuth
                </h2>

                {/* GitHub */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <svg
                      className="w-4 h-4 fill-current text-white shrink-0"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <div>
                      <div className="text-xs font-medium text-white">
                        GitHub
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Connected as @harkitsingh
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="px-3 py-1.5 rounded-lg bg-white/4 hover:bg-white/8 border border-white/10 text-[11px] font-medium text-gray-300 transition-colors"
                  >
                    Disconnect
                  </button>
                </div>

                {/* Google */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                      />
                    </svg>
                    <div>
                      <div className="text-xs font-medium text-white">
                        Google
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Connected as harkit@example.com
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email Delivery */}
                <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                  <Mail className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-white">
                      Email Delivery
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Resend API Connected (Daily Cron enabled)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sticky/Footer Action Bar */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
          <button
            type="button"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-colors"
          >
            Save Changes
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
