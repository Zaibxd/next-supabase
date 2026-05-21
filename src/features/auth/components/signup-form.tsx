"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { signUp } from "../actions";
import { signUpSchema } from "../validations";
import { SubmitButton } from "./submit-button";

export function SignUpForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setServerMessage(null);

    // Validate with Zod
    const validation = signUpSchema.safeParse({ email, password, confirmPassword });
    if (!validation.success) {
      const fieldErrors: {
        email?: string;
        password?: string;
        confirmPassword?: string;
      } = {};
      validation.error.issues.forEach((err) => {
        const path = err.path[0];
        if (path === "email") fieldErrors.email = err.message;
        if (path === "password") fieldErrors.password = err.message;
        if (path === "confirmPassword") fieldErrors.confirmPassword = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});

    startTransition(async () => {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append("confirmPassword", confirmPassword);

      const res = await signUp(formData);
      if (res?.error) {
        setServerError(res.error);
      } else if (res?.success && res.message) {
        setServerMessage(res.message);
        // Clear fields on successful sign up to encourage checking inbox
        setEmail("");
        setPassword("");
        setConfirmPassword("");
      }
    });
  };

  return (
    <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)]">
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-xl shadow-purple-500/20 mb-6 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold bg-linear-to-b from-white to-white/60 bg-clip-text text-transparent mb-3">
          Create Account
        </h1>
        <p className="text-gray-400 text-sm text-center max-w-[240px]">
          Start your journey into the secure workspace today.
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/5 border border-red-500/20 text-red-400 text-xs font-medium flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {serverError}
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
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
                : "border border-white/10 focus:ring-purple-500/40 focus:border-purple-500/40"
            }`}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1 ml-2 animate-in fade-in slide-in-from-top-1">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">
            Password
          </label>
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
                : "border border-white/10 focus:ring-purple-500/40 focus:border-purple-500/40"
            }`}
          />
          {errors.password && (
            <p className="text-red-400 text-xs mt-1 ml-2 animate-in fade-in slide-in-from-top-1">
              {errors.password}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="confirmPassword" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }}
            className={`block w-full rounded-2xl bg-white/[0.03] px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all duration-300 shadow-inner ${
              errors.confirmPassword
                ? "border border-red-500/30 focus:ring-red-500/40 focus:border-red-500/40"
                : "border border-white/10 focus:ring-purple-500/40 focus:border-purple-500/40"
            }`}
          />
          {errors.confirmPassword && (
            <p className="text-red-400 text-xs mt-1 ml-2 animate-in fade-in slide-in-from-top-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4 pt-4">
          <SubmitButton 
            isPending={isPending} 
            text="Create New Account" 
            loadingText="Creating account..." 
            gradientFrom="from-purple-600"
            gradientTo="to-indigo-600"
            shadowColor="shadow-purple-500/20"
          />
        </div>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-purple-500 hover:text-purple-400 font-semibold transition-colors underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
