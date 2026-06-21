"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, Compass, BookOpen, Clock, Tag, Trophy, SlidersHorizontal, ArrowRight, ShieldAlert } from 'lucide-react';
import { SEED_ROADMAPS } from '../../lib/db-seed';
import { Roadmap } from '../../types';

function RoadmapsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL Initial State
  const initialQ = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'All';
  const initialDifficulty = searchParams.get('difficulty') || 'All';

  // React State
  const [search, setSearch] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState(initialDifficulty);
  const [filteredRoadmaps, setFilteredRoadmaps] = useState<Roadmap[]>(SEED_ROADMAPS);

  // Sync state if URL changes
  useEffect(() => {
    setSearch(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || 'All');
    setSelectedDifficulty(searchParams.get('difficulty') || 'All');
  }, [searchParams]);

  // Apply filters
  useEffect(() => {
    let result = SEED_ROADMAPS;

    // Search query filter
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        r =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          (r.exam && r.exam.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(r => r.category === selectedCategory);
    }

    // Difficulty filter (approximate matching based on roadmap labels)
    if (selectedDifficulty !== 'All') {
      const diff = selectedDifficulty.toLowerCase();
      result = result.filter(r => r.difficulty.toLowerCase().includes(diff));
    }

    setFilteredRoadmaps(result);
  }, [search, selectedCategory, selectedDifficulty]);

  // Update query params helper
  const updateURL = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'All' || !value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/roadmaps?${params.toString()}`);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    updateURL('category', cat);
  };

  const handleDifficultyChange = (diff: string) => {
    setSelectedDifficulty(diff);
    updateURL('difficulty', diff);
  };

  const categories = ['All', 'Competitive Exams', 'Technical Skills', 'Core Computer Science'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-500 to-cyan-500 opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
      </div>

      {/* Page Title */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
          <Compass className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          Learning Roadmaps
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
          Browse structured learning paths for university curriculum, technical skill building, and engineering exams.
        </p>
      </div>

      {/* Search & Filters Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side Filter Controls (Desktop Sidebar / Mobile Drawer style) */}
        <div className="lg:col-span-1 space-y-6 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl shadow-md backdrop-blur-md h-fit">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-100 dark:border-slate-850">
            <SlidersHorizontal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-slate-900 dark:text-white text-base">Filter Paths</h2>
          </div>

          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider">Search</label>
            <div className="relative flex items-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden px-3">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  updateURL('q', e.target.value);
                }}
                placeholder="Search by keywords..."
                className="w-full py-2.5 bg-transparent outline-none text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider block">Category</label>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/10'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Filters */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider block">Difficulty</label>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => handleDifficultyChange(diff)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    selectedDifficulty === diff
                      ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/10'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Roadmaps Grid */}
        <div className="lg:col-span-3">
          {filteredRoadmaps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredRoadmaps.map((roadmap) => (
                <div
                  key={roadmap.id}
                  className="flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-indigo-500/20 transition-all duration-300 relative group animate-fadeIn"
                >
                  <div className="flex-grow">
                    <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold mb-3">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                        {roadmap.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">
                      {roadmap.title}
                    </h3>
                    
                    {roadmap.exam && (
                      <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-[10px] font-bold mt-1 uppercase tracking-wider">
                        <Trophy className="w-3 h-3 text-amber-500" />
                        <span>{roadmap.exam}</span>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed line-clamp-3">
                      {roadmap.description}
                    </p>
                  </div>

                  {/* Metadata labels */}
                  <div className="grid grid-cols-2 gap-2 mt-6 py-3 border-y border-slate-100 dark:border-slate-850 text-xs">
                    <div className="flex items-center space-x-1.5 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{roadmap.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-500">
                      <Tag className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{roadmap.difficulty.split('→')[0].trim()}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Link
                      href={`/roadmaps/${roadmap.id}`}
                      className="inline-flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1.5 transition-transform"
                    >
                      View Full Path <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 dark:border-slate-855 rounded-3xl bg-white dark:bg-slate-900/10 text-center animate-fadeIn">
              <ShieldAlert className="w-12 h-12 text-slate-400 mb-4" />
              <h3 className="text-lg font-bold text-slate-850 dark:text-white">No roadmaps matched your filter</h3>
              <p className="text-sm text-slate-500 dark:text-slate-455 mt-1 max-w-sm">
                Try widening your search terms or selecting "All" categories and difficulties to explore available pathways.
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                  setSelectedDifficulty('All');
                  router.push('/roadmaps');
                }}
                className="mt-6 bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RoadmapsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">
        Loading roadmaps...
      </div>
    }>
      <RoadmapsContent />
    </Suspense>
  );
}
