"use client";

import { signOut } from "@/features/auth/actions";

interface DashboardViewProps {
  email?: string;
  userId?: string;
}

export function DashboardView({ email = "User", userId }: DashboardViewProps) {
  return (
    <div className="min-h-screen bg-transparent text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full -z-10" />

      <header className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg shadow-blue-500/20" />
            <span className="font-bold text-xl tracking-tight">
              SupabaseAuth
            </span>
          </div>

          <form action={signOut}>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            Welcome back,{" "}
            <span className="text-blue-400">
              {email.split("@")[0] || "User"}
            </span>
          </h1>
          <p className="text-gray-400">
            Here&apos;s an overview of your account information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                Profile Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <p className="text-lg font-medium truncate">{email}</p>
                </div>
                {userId && (
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      User ID
                    </label>
                    <p className="text-sm font-mono text-gray-300 truncate">
                      {userId}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-xl font-semibold mb-4">Account Security</h2>
              <p className="text-gray-400 text-sm mb-6">
                Your account is protected by Supabase Auth with encrypted
                sessions.
              </p>
              <div className="flex gap-4">
                <button className="px-4 py-2 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 text-sm font-medium hover:bg-blue-600/20 transition-colors cursor-pointer">
                  Change Password
                </button>
                <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer">
                  Setup 2FA
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 shadow-xl shadow-blue-900/20">
              <h2 className="text-xl font-bold mb-2">Pro Plan</h2>
              <p className="text-blue-100 text-sm mb-6">
                You are currently on the trial version of the Pro plan.
              </p>
              <button className="w-full py-3 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition-colors cursor-pointer">
                Upgrade Now
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-widest text-center">
                Active Session
              </h3>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2" />
                <span className="text-sm font-medium">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
