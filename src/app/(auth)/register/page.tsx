"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  Compass,
  CheckCircle2,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Loader2,
} from "lucide-react";
import { registerUser } from "@/actions/auth.actions";
import { Skeleton } from "@/components/ui/skeleton";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"github" | "google" | null>(
    null,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await registerUser({ name, email, password, confirmPassword });
    if (res.error) {
      setError(res.error);
      setLoading(false);
      return;
    }

    const loginRes = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (loginRes?.error) {
      router.push("/login");
      return;
    }

    router.push("/board");
    router.refresh();
  };

  const handleOAuth = async (provider: "github" | "google") => {
    setOauthLoading(provider);
    await signIn(provider, { callbackUrl: "/board" });
  };

  return (
    <div className="min-h-screen bg-[#060913] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <Link href="/" className="flex items-center gap-2 mb-10">
            <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Compass className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold">JobTracker</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold mb-5">
            Launch Your Career Search
          </h1>
          <ul className="space-y-3 mb-8 text-xs sm:text-sm text-gray-300">
            {[
              "Type-safe tracking powered by TypeScript & Prisma",
              "Interactive Kanban board & drag-and-drop workflow",
              "Automated follow-up reminders & daily cron summaries",
              "Analytics dashboard with application funnel & response rates",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs sm:text-sm text-gray-400 max-w-md">
            “The easiest way to ditch scattered spreadsheets during placement
            season.”
          </p>
        </div>

        {/* Right Auth Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-[#0b101d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold mb-1">Create an Account</h2>
              <p className="text-xs text-gray-400">
                Start tracking your job applications today
              </p>
            </div>

            <div className="grid grid-cols-2 p-1 rounded-xl bg-white/4 border border-white/5 mb-5">
              <Link
                href="/login"
                className="py-2 text-xs font-semibold rounded-lg text-gray-400 hover:text-white text-center"
              >
                Sign In
              </Link>
              <button
                type="button"
                className="py-2 text-xs font-semibold rounded-lg bg-[#161f33] text-white"
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                {error}
              </div>
            )}

            {/* OAuth Buttons with Icons + Skeleton */}
            <div className="space-y-2.5 mb-5">
              {oauthLoading === "github" ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <button
                  type="button"
                  disabled={oauthLoading !== null}
                  onClick={() => handleOAuth("github")}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/10 text-xs font-medium text-gray-200 transition-colors disabled:opacity-50"
                >
                  <svg
                    className="w-4 h-4 fill-current text-white"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  Sign up with GitHub
                </button>
              )}

              {oauthLoading === "google" ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <button
                  type="button"
                  disabled={oauthLoading !== null}
                  onClick={() => handleOAuth("google")}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/10 text-xs font-medium text-gray-200 transition-colors disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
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
                  Sign up with Google
                </button>
              )}
            </div>

            <div className="relative flex items-center justify-center mb-5">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-[#0b101d] px-3 text-[10px] font-semibold tracking-wider text-gray-500 uppercase absolute">
                or sign up with email
              </span>
            </div>

            <form className="space-y-3.5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Harkit Singh"
                  className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="harkit@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Password <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3 py-2 pr-9 rounded-xl bg-white/3 border border-white/10 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5 text-[10px] text-emerald-400">
                  <span className="flex items-center gap-1">
                    <Check className="w-3 h-3" /> At least 8 characters
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3 h-3" /> 1 number
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3 h-3" /> 1 special character
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Confirm Password <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3 py-2 rounded-xl bg-white/3 border border-white/10 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-[0_0_25px_rgba(37,99,235,0.35)] disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Create Account
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-white/5 text-center">
              <p className="text-xs text-gray-400">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-400 font-medium">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
