"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Compass, BookOpen, Trophy, Code, ArrowRight, Star, ChevronRight } from 'lucide-react';
import { SEED_ROADMAPS } from '../lib/db-seed';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/roadmaps?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/roadmaps');
    }
  };

  const featuredRoadmaps = SEED_ROADMAPS.filter(r => r.is_featured);

  const categories = [
    {
      name: 'Competitive Exams',
      description: 'Structured pathways for GATE, placements, and national level exams.',
      icon: Trophy,
      color: 'from-amber-500/20 to-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/10',
      href: '/roadmaps?category=Competitive+Exams'
    },
    {
      name: 'Technical Skills',
      description: 'Master software engineering, dynamic programming, and programming languages.',
      icon: Code,
      color: 'from-blue-500/20 to-indigo-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/10',
      href: '/roadmaps?category=Technical+Skills'
    },
    {
      name: 'Core Computer Science',
      description: 'Core concepts like Databases, Computer Networks, and Operating Systems.',
      icon: BookOpen,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/10',
      href: '/roadmaps?category=Core+Computer+Science'
    }
  ];

  return (
    <div className="relative isolate min-h-screen">
      {/* Background decorations */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-500 to-cyan-400 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem] animate-pulseSlow"></div>
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 -z-10 grid-bg opacity-100"></div>

      {/* HERO SECTION */}
      <section className="relative px-6 pt-16 pb-20 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="mx-auto max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 mb-6 rounded-full border border-indigo-500/20 bg-indigo-500/5 dark:bg-indigo-500/10 backdrop-blur-md text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Discover GATE 2027 & Placement Pathways</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-800 dark:from-white dark:via-indigo-100 dark:to-slate-300 leading-tight">
            Structure Your Learning.<br />
            <span className="text-indigo-600 dark:text-indigo-400">Own Your Career.</span>
          </h1>
          
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            EduPath India provides Indian students and engineering aspirants with guided, month-by-month roadmaps, handpicked playlists, notes, and PYQ trackers.
          </p>

          {/* Search Bar Form */}
          <form onSubmit={handleSearchSubmit} className="mt-10 max-w-xl mx-auto relative group">
            <div className="relative flex items-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg shadow-indigo-600/5 focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500 transition-all duration-300 overflow-hidden px-4">
              <Search className="w-5 h-5 text-slate-400 mr-2 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roadmaps (e.g., GATE CSE, DSA, DBMS)..."
                className="w-full py-4 bg-transparent outline-none text-slate-900 dark:text-white text-sm sm:text-base"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors flex-shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
            <span>Popular:</span>
            <Link href="/roadmaps" className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">GATE CSE 2027</Link>
            <Link href="/roadmaps" className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">DSA Roadmap</Link>
            <Link href="/roadmaps" className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Computer Networks</Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-16 bg-slate-100/50 dark:bg-slate-950/20 border-y border-slate-200/50 dark:border-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Explore Categories</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Find a path tailored to your exam prep or career aspirations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, idx) => {
              const IconComponent = cat.icon;
              return (
                <Link
                  key={idx}
                  href={cat.href}
                  className="flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-indigo-500/20 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className={`p-3 rounded-xl w-fit bg-gradient-to-br ${cat.color} border mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 flex-grow leading-relaxed">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-4 group-hover:translate-x-1.5 transition-transform">
                    View Roadmaps <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED ROADMAPS */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Featured Pathways</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Comprehensive learning structures compiled by academic and industry professionals</p>
          </div>
          <Link
            href="/roadmaps"
            className="flex items-center space-x-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-4 sm:mt-0 group hover:underline"
          >
            <span>View all roadmaps</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredRoadmaps.map((roadmap) => (
            <div
              key={roadmap.id}
              className="flex flex-col p-8 rounded-3xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-lg hover:shadow-2xl hover:border-indigo-500/20 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Highlight ribbon */}
              <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden pointer-events-none">
                <div className="bg-indigo-600 text-white text-xs font-bold text-center py-1 absolute transform rotate-45 top-6 -right-8 w-28 uppercase tracking-widest shadow-md">
                  Featured
                </div>
              </div>

              <div className="flex-grow">
                <div className="flex flex-wrap gap-2 text-xs font-semibold mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                    {roadmap.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-400">
                    {roadmap.duration}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-400">
                    {roadmap.difficulty}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {roadmap.title}
                </h3>
                
                {roadmap.exam && (
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                    Target: {roadmap.exam}
                  </p>
                )}

                <p className="text-sm text-slate-500 dark:text-slate-450 mt-4 leading-relaxed line-clamp-3">
                  {roadmap.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="block font-semibold">Study Time:</span>
                  <span className="truncate max-w-[180px] sm:max-w-none block">{roadmap.estimated_time.split('|')[0]}</span>
                </div>
                <Link
                  href={`/roadmaps/${roadmap.id}`}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white text-sm font-semibold shadow-md transition-all group-hover:scale-105"
                >
                  Start Learning
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-800 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 px-8 py-16 sm:px-16 sm:py-20 shadow-2xl text-center border border-indigo-500/20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Track Your Preparation in Real Time
            </h2>
            <p className="mx-auto mt-4 text-base leading-relaxed text-indigo-100 dark:text-slate-350">
              Save roadmaps to your personal dashboard, check off studied topics, track mock tests, log solved PYQs, and review your progress stats dynamically.
            </p>
            <div className="mt-8 flex justify-center gap-x-4">
              <Link
                href="/auth/signup"
                className="bg-white hover:bg-indigo-50 text-indigo-700 px-6 py-3.5 rounded-xl text-sm font-semibold shadow-md hover:scale-105 transition-all"
              >
                Create Free Account
              </Link>
              <Link
                href="/roadmaps"
                className="text-white hover:text-indigo-100 flex items-center space-x-1 text-sm font-semibold px-6 py-3.5 border border-white/20 hover:border-white/50 rounded-xl bg-white/5 backdrop-blur-md transition-all"
              >
                Browse Roadmaps
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Bottom decorative blob */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-indigo-500 to-cyan-500 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72rem]"></div>
      </div>
    </div>
  );
}
