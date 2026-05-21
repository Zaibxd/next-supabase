"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { signIn } from "../actions";
import { loginSchema } from "../validations";
import { SubmitButton } from "./submit-button";

interface LoginFormProps {
  initialError?: string | null;
  initialMessage?: string | null;
}

export function LoginForm({ initialError = null, initialMessage = null }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState<string | null>(initialError);
  const [serverMessage, setServerMessage] = useState<string | null>(initialMessage);
  
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setServerMessage(null);

    // Validate with Zod
    const validation = loginSchema.safeParse({ email, password });
    if (!validation.success) {
      const fieldErrors: { email?: string; password?: string } = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0] === "email") fieldErrors.email = err.message;
        if (err.path[0] === "password") fieldErrors.password = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});

    startTransition(async () => {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const res = await signIn(formData);
      if (res?.error) {
        setServerError(res.error);
      }
    });
  };

  return (
    <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)]">
      <div className="flex flex-col items-center mb-10">
        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl shadow-blue-500/20 mb-6 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold bg-linear-to-b from-white to-white/60 bg-clip-text text-transparent mb-3">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-sm text-center max-w-[240px]">
          Sign in to access your secure private dashboard.
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/5 border border-red-500/20 text-red-400 text-xs font-medium flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {serverError === "email rate limit exceeded" 
            ? "Rate limit hit. Please wait 5-10 minutes before trying again." 
            : serverError}
        </div>
      )}
      {serverMessage && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {serverMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={`block w-full rounded-2xl bg-white/[0.03] px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all duration-300 shadow-inner ${
              errors.email
                ? "border border-red-500/30 focus:ring-red-500/40 focus:border-red-500/40"
                : "border border-white/10 focus:ring-blue-500/40 focus:border-blue-500/40"
            }`}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1 ml-2 animate-in fade-in slide-in-from-top-1">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between ml-1">
            <label htmlFor="password" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Password
            </label>
            <button type="button" className="text-[10px] font-bold text-blue-500/80 hover:text-blue-400 uppercase tracking-wider transition-colors">
              Forgot?
            </button>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            className={`block w-full rounded-2xl bg-white/[0.03] px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all duration-300 shadow-inner ${
              errors.password
                ? "border border-red-500/30 focus:ring-red-500/40 focus:border-red-500/40"
                : "border border-white/10 focus:ring-blue-500/40 focus:border-blue-500/40"
            }`}
          />
          {errors.password && (
            <p className="text-red-400 text-xs mt-1 ml-2 animate-in fade-in slide-in-from-top-1">
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4 pt-4">
          <SubmitButton 
            isPending={isPending} 
            text="Sign In to Dashboard" 
            loadingText="Signing in..." 
            gradientFrom="from-blue-600"
            gradientTo="to-indigo-600"
            shadowColor="shadow-blue-500/20"
          />
        </div>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-400">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-blue-500 hover:text-blue-400 font-semibold transition-colors underline underline-offset-4"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
