"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Trophy, BookOpen, Clock, Compass, ShieldAlert, 
  Trash2, ArrowRight, User, RefreshCcw, LayoutDashboard,
  CheckCircle, ListTodo
} from 'lucide-react';

import { getLearningStats, getCurrentUser, unsaveRoadmap, LearningStats } from '../../lib/storage';
import { UserProfile } from '../../types';
import StatsChart from '../../components/StatsChart';

export default function UserDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<LearningStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStatsAndUser = async () => {
    setIsLoading(true);
    const activeUser = await getCurrentUser();
    setUser(activeUser);

    if (activeUser) {
      const activeStats = await getLearningStats();
      setStats(activeStats);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchStatsAndUser();

    // Register handlers to fetch stats on change
    const handleAuthChange = () => {
      fetchStatsAndUser();
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
    };
  }, []);

  const handleUnsave = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const success = await unsaveRoadmap(id);
    if (success) {
      fetchStatsAndUser();
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <RefreshCcw className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
        <span className="text-sm font-semibold text-slate-500 mt-3">Loading dashboard details...</span>
      </div>
    );
  }

  // LOCKED STATE (if user is not signed in)
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center animate-fadeIn">
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-xl backdrop-blur-md">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/10 text-indigo-600 dark:text-indigo-400 w-fit mx-auto mb-6">
            <LayoutDashboard className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Locked</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Please log in or create a free account to subscribe to roadmaps, track monthly completions, and analyze learning statistics.
          </p>
          <div className="mt-8 space-y-3">
            <Link
              href="/auth/login?redirect=/dashboard"
              className="flex items-center justify-center w-full bg-indigo-650 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold text-sm shadow-md transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup?redirect=/dashboard"
              className="flex items-center justify-center w-full border border-slate-250 dark:border-slate-850 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900 py-3 rounded-xl font-semibold text-sm transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-500 to-cyan-505 opacity-5 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
      </div>

      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200 dark:border-slate-900">
        <div className="flex items-center space-x-4">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.full_name}
              className="w-14 h-14 rounded-full border-2 border-indigo-500/20 object-cover"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-indigo-100 dark:bg-indigo-950/60 border-2 border-indigo-500/10 flex items-center justify-center text-indigo-650 dark:text-indigo-400 font-bold text-xl">
              <User className="w-7 h-7" />
            </div>
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Welcome, {user.full_name}!
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
              Account: <span className="font-semibold">{user.email}</span>
            </p>
          </div>
        </div>
      </div>

      {/* METRIC CARDS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-md flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Paths</div>
            <div className="text-xl font-extrabold text-slate-800 dark:text-white leading-none mt-1">
              {stats?.totalSavedRoadmaps || 0}
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-md flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stages Done</div>
            <div className="text-xl font-extrabold text-slate-800 dark:text-white leading-none mt-1">
              {stats?.completedStagesCount || 0}
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-md flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">PYQs Solved</div>
            <div className="text-xl font-extrabold text-slate-800 dark:text-white leading-none mt-1">
              {stats?.totalSolvedPYQs || 0}
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-md flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <ListTodo className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Topics Finished</div>
            <div className="text-xl font-extrabold text-slate-800 dark:text-white leading-none mt-1">
              {stats?.totalCompletedTopics || 0}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Chart Section */}
        <div className="lg:col-span-2 space-y-6">
          <StatsChart data={stats?.roadmapStats || []} />
        </div>

        {/* Right Side: Saved Roadmaps Subscriptions List */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-4">My Subscriptions</h3>
            
            {stats && stats.roadmapStats.length > 0 ? (
              <div className="space-y-4">
                {stats.roadmapStats.map((item) => (
                  <div
                    key={item.roadmapId}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 hover:border-indigo-500/20 transition-colors relative group"
                  >
                    <div className="pr-6">
                      <div className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        {item.category}
                      </div>
                      <h4 className="text-sm font-bold text-slate-850 dark:text-white leading-tight mt-0.5">
                        {item.title}
                      </h4>
                    </div>

                    {/* Unsave action (garbage icon) */}
                    <button
                      onClick={(e) => handleUnsave(e, item.roadmapId)}
                      className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                      title="Unsubscribe from Roadmap"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Progress details */}
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-500">Progress</span>
                        <span className="text-indigo-600 dark:text-indigo-400">{item.completionPercentage}%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-indigo-650 dark:bg-indigo-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${item.completionPercentage}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-850/50 flex justify-between items-center text-xs">
                      <span className="text-slate-500">
                        {item.completedStages}/{item.totalStages} Stages Done
                      </span>
                      <Link
                        href={`/roadmaps/${item.roadmapId}`}
                        className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                      >
                        Resume Path <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Compass className="w-10 h-10 text-slate-400 mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400">You are not subscribed to any roadmaps yet.</p>
                <Link
                  href="/roadmaps"
                  className="mt-4 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center"
                >
                  Explore Roadmaps <ChevronRight className="w-3 h-3 ml-0.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple Chevron helper
function ChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
