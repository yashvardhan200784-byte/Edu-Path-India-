"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { GraduationCap, Mail, Lock, User, ShieldAlert, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { signup } from '../../../lib/storage';
import { hasSupabaseConfig } from '../../../lib/supabase';

function SignupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const { user, error: signupError } = await signup(email, password, fullName);
      if (signupError) {
        setError(signupError);
      } else if (user) {
        window.dispatchEvent(new Event('auth-change'));
        router.push(redirectUrl);
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 p-8 rounded-3xl shadow-xl backdrop-blur-md animate-fadeIn">
      {/* Logo */}
      <div className="flex flex-col items-center mb-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-indigo-600 text-white">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
            EduPath<span className="text-indigo-600 dark:text-indigo-400"> India</span>
          </span>
        </Link>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mt-4">Join EduPath India</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Start tracking your learning journey</p>
      </div>

      {/* Info warning for Local Mock Fallback */}
      {!hasSupabaseConfig && (
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-600 dark:text-amber-400 text-xs leading-relaxed flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>
            <strong>Local Mode</strong>: Enter any name and email. Progress will be saved directly in your browser.
          </span>
        </div>
      )}

      {/* Form Error */}
      {error && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 dark:text-rose-400 text-xs font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
          <div className="relative flex items-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden px-3">
            <User className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Aarav Sharma"
              className="w-full py-2.5 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
          <div className="relative flex items-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden px-3">
            <Mail className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aarav@example.com"
              className="w-full py-2.5 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Password</label>
          <div className="relative flex items-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden px-3">
            <Lock className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full py-2.5 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-450 hover:text-slate-600 dark:hover:text-slate-350 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Confirm Password</label>
          <div className="relative flex items-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden px-3">
            <Lock className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full py-2.5 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
              required
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50"
        >
          <span>{isSubmitting ? 'Creating account...' : 'Create Account'}</span>
          {!isSubmitting && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      {/* Login redirect */}
      <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Already have an account?{' '}
        <Link
          href={`/auth/login?redirect=${encodeURIComponent(redirectUrl)}`}
          className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative">
      <div className="absolute inset-0 -z-10 grid-bg opacity-40"></div>
      <Suspense fallback={
        <div className="text-slate-500 text-sm">
          Loading signup form...
        </div>
      }>
        <SignupFormContent />
      </Suspense>
    </div>
  );
}
