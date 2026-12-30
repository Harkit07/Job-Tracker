"use client";

import React, { useEffect, useState } from "react";
import { Download, Trash2, Save, LogOut } from "lucide-react";
import {
  updateProfileAction,
  deleteAccountAction,
  logoutAction,
} from "@/actions/auth.actions";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("MCA Student / Job Seeker");
  const [emailReminders, setEmailReminders] = useState(true);
  const [dailySummary, setDailySummary] = useState(true);
  const [reminderTiming, setReminderTiming] = useState("7 days after applying");
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setName(d.user.name ?? "");
          setEmail(d.user.email ?? "");
          setRole(d.user.role ?? "MCA Student / Job Seeker");
          setEmailReminders(d.user.emailReminders ?? true);
          setDailySummary(d.user.dailySummary ?? true);
          setReminderTiming(d.user.reminderTiming ?? "7 days after applying");
        }
      });
  }, []);

  const saveProfile = async () => {
    setStatusMsg("");
    const res = await updateProfileAction({
      name,
      role,
      emailReminders,
      dailySummary,
      reminderTiming,
    });
    setStatusMsg(res.success ? "Saved successfully" : res.error || "Failed");
  };

  return (
    <div className="min-h-screen bg-[#060913] text-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-xs text-gray-400 mt-1">
              Manage your account, preferences, reminders, and database
              connections
            </p>
          </div>

          {/* Logout Button in Header */}
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-xs font-medium text-red-400 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </form>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs text-blue-300">
            {statusMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Profile */}
          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-3">
            <h2 className="text-sm font-semibold">Profile Information</h2>
            <div>
              <label className="block text-[11px] text-gray-400 mb-1">
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-400 mb-1">
                Email
              </label>
              <input
                value={email}
                disabled
                className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs opacity-70"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-400 mb-1">
                Role / Tag
              </label>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs"
              />
            </div>
            <button
              onClick={saveProfile}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> Save Profile
            </button>
          </div>

          {/* Reminders */}
          <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 space-y-4">
            <h2 className="text-sm font-semibold">
              Notifications &amp; Follow-up Reminders
            </h2>
            <label className="flex items-center justify-between text-xs">
              <span>Email follow-up reminders</span>
              <input
                type="checkbox"
                checked={emailReminders}
                onChange={(e) => setEmailReminders(e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between text-xs">
              <span>Daily Summary</span>
              <input
                type="checkbox"
                checked={dailySummary}
                onChange={(e) => setDailySummary(e.target.checked)}
              />
            </label>
            <div>
              <label className="block text-[11px] text-gray-400 mb-1">
                Reminder timing
              </label>
              <select
                value={reminderTiming}
                onChange={(e) => setReminderTiming(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0d1322] border border-white/10 text-xs"
              >
                <option>Reminder timing: 7 days after applying</option>
                <option>Reminder timing: 3 days after applying</option>
                <option>Reminder timing: 14 days after applying</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data & Danger Zone + Logout */}
        <div className="rounded-2xl bg-[#0b101d]/90 border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold">Data &amp; Backups</h2>
            <a
              href="/api/export"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/4 hover:bg-white/8 border border-white/10 text-xs"
            >
              <Download className="w-3.5 h-3.5" /> Export All Data (CSV)
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Logout Button in Account Actions */}
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </form>

            <button
              onClick={async () => {
                if (confirm("Permanently delete account and all data?")) {
                  await deleteAccountAction();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-medium transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
