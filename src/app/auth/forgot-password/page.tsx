"use client";

import { useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Mail, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { hasSupabaseConfig, supabase } from '../../../lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      if (hasSupabaseConfig && supabase) {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/update-password`,
        });
        if (resetError) throw new Error(resetError.message);
      } else {
        // Mock send
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setIsSent(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to send reset link. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 relative">
      <div className="absolute inset-0 -z-10 grid-bg opacity-40"></div>
      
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
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mt-4">Reset Password</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">We will email you a password recovery link</p>
        </div>

        {isSent ? (
          <div className="space-y-6 text-center animate-fadeIn">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/10 text-emerald-600 dark:text-emerald-450 w-fit mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white text-base">Check Your Inbox</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                If the email address <strong>{email}</strong> is associated with an account, you will receive a link to reset your password.
              </p>
            </div>
            <Link
              href="/auth/login"
              className="flex items-center justify-center space-x-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {error && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 dark:text-rose-400 text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
                <div className="relative flex items-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden px-3">
                  <Mail className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full py-2.5 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Sending link...' : 'Send Recovery Link'}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <Link
              href="/auth/login"
              className="flex items-center justify-center space-x-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
