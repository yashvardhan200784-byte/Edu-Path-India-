"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, Bookmark, BookmarkCheck, Calendar, Clock, 
  ChevronDown, ChevronUp, CheckSquare, Square, 
  ExternalLink, Minus, Plus, HelpCircle, Trophy, BookOpen, 
  ListTodo, Milestone, RefreshCcw
} from 'lucide-react';
import Link from 'next/link';

import { SEED_ROADMAPS, SEED_STAGES, SEED_RESOURCES } from '../../../lib/db-seed';
import { 
  getCurrentUser, 
  getSavedRoadmaps, 
  saveRoadmap, 
  unsaveRoadmap, 
  getRoadmapProgress, 
  saveStageProgress 
} from '../../../lib/storage';
import { UserProfile, UserProgress, RoadmapStage, Resource } from '../../../types';

export default function RoadmapDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [roadmapId, setRoadmapId] = useState<string | null>(null);
  
  // Resolve params
  useEffect(() => {
    params.then(resolved => setRoadmapId(resolved.id));
  }, [params]);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [stages, setStages] = useState<RoadmapStage[]>([]);
  const [resourcesByStage, setResourcesByStage] = useState<Record<string, Resource[]>>({});
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({});
  const [progressMap, setProgressMap] = useState<Record<string, UserProgress>>({});
  const [isLoading, setIsLoading] = useState(true);

  // Roadmap details
  const roadmap = SEED_ROADMAPS.find(r => r.id === roadmapId);

  // Load Initial Data
  useEffect(() => {
    if (!roadmapId) return;

    const loadData = async () => {
      setIsLoading(true);
      const activeUser = await getCurrentUser();
      setUser(activeUser);

      // Load roadmaps list
      const roadmapsStages = SEED_STAGES.filter(s => s.roadmap_id === roadmapId)
        .sort((a, b) => a.sequence_order - b.sequence_order);
      setStages(roadmapsStages);

      // Group resources
      const resMap: Record<string, Resource[]> = {};
      roadmapsStages.forEach(stage => {
        resMap[stage.id] = SEED_RESOURCES.filter(r => r.stage_id === stage.id);
      });
      setResourcesByStage(resMap);

      // Default expand the first stage/month
      if (roadmapsStages.length > 0) {
        setExpandedStages({ [roadmapsStages[0].id]: true });
      }

      // Check if saved
      if (activeUser) {
        const savedList = await getSavedRoadmaps();
        setIsSaved(savedList.includes(roadmapId));

        // Load progress
        const prog = await getRoadmapProgress(roadmapId);
        setProgressMap(prog);
      } else {
        // Load local guest progress if active
        const prog = await getRoadmapProgress(roadmapId);
        setProgressMap(prog);
      }
      setIsLoading(false);
    };

    loadData();
  }, [roadmapId]);

  // Toggle saving
  const handleSaveToggle = async () => {
    if (!roadmapId) return;
    
    if (!user) {
      // Force mock login or redirect
      router.push(`/auth/login?redirect=/roadmaps/${roadmapId}`);
      return;
    }

    if (isSaved) {
      const ok = await unsaveRoadmap(roadmapId);
      if (ok) setIsSaved(false);
    } else {
      const ok = await saveRoadmap(roadmapId);
      if (ok) setIsSaved(true);
    }
  };

  // Toggle stage expand/collapse
  const toggleStageExpand = (stageId: string) => {
    setExpandedStages(prev => ({
      ...prev,
      [stageId]: !prev[stageId]
    }));
  };

  // Topic Checkbox Toggle
  const handleTopicToggle = async (stage: RoadmapStage, topic: string) => {
    const stageId = stage.id;
    const currentProgress = progressMap[stageId] || {
      id: `prog-${stageId}-${Date.now()}`,
      user_id: user?.id || 'guest',
      roadmap_id: roadmapId!,
      stage_id: stageId,
      completed_topics: [],
      pyqs_solved: 0,
      is_completed: false,
      updated_at: new Date().toISOString()
    };

    let updatedTopics = [...currentProgress.completed_topics];
    if (updatedTopics.includes(topic)) {
      updatedTopics = updatedTopics.filter(t => t !== topic);
    } else {
      updatedTopics.push(topic);
    }

    const totalTopics = stage.topic_checklist.length;
    // Calculate if complete
    const isCompleted = totalTopics > 0 && updatedTopics.length === totalTopics;

    const success = await saveStageProgress(
      roadmapId!,
      stageId,
      updatedTopics,
      currentProgress.pyqs_solved,
      isCompleted
    );

    if (success) {
      setProgressMap(prev => ({
        ...prev,
        [stageId]: {
          ...currentProgress,
          completed_topics: updatedTopics,
          is_completed: isCompleted
        }
      }));
    }
  };

  // PYQ Solved Counter
  const handlePYQCounter = async (stage: RoadmapStage, increment: boolean) => {
    const stageId = stage.id;
    const currentProgress = progressMap[stageId] || {
      id: `prog-${stageId}-${Date.now()}`,
      user_id: user?.id || 'guest',
      roadmap_id: roadmapId!,
      stage_id: stageId,
      completed_topics: [],
      pyqs_solved: 0,
      is_completed: false,
      updated_at: new Date().toISOString()
    };

    let val = currentProgress.pyqs_solved;
    if (increment) {
      val += 5;
    } else {
      val = Math.max(0, val - 5);
    }

    const success = await saveStageProgress(
      roadmapId!,
      stageId,
      currentProgress.completed_topics,
      val,
      currentProgress.is_completed
    );

    if (success) {
      setProgressMap(prev => ({
        ...prev,
        [stageId]: {
          ...currentProgress,
          pyqs_solved: val
        }
      }));
    }
  };

  // Computes progress summary for a stage
  const getStageStats = (stage: RoadmapStage) => {
    const prog = progressMap[stage.id];
    const completedCount = prog?.completed_topics.length || 0;
    const totalCount = stage.topic_checklist.length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    
    return {
      completedCount,
      totalCount,
      percentage,
      pyqsSolved: prog?.pyqs_solved || 0
    };
  };

  // Computes overall roadmap progress
  const getOverallProgress = () => {
    let totalTopics = 0;
    let completedTopics = 0;
    let totalPYQTarget = 0;
    let solvedPYQs = 0;

    stages.forEach(stage => {
      totalTopics += stage.topic_checklist.length;
      totalPYQTarget += stage.pyq_target;

      const prog = progressMap[stage.id];
      if (prog) {
        completedTopics += prog.completed_topics.length;
        solvedPYQs += prog.pyqs_solved;
      }
    });

    const completionPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    return {
      completionPercentage,
      totalTopics,
      completedTopics,
      totalPYQTarget,
      solvedPYQs
    };
  };

  if (isLoading || !roadmap) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-12">
        <RefreshCcw className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
        <span className="text-sm font-semibold text-slate-500 mt-3">Loading learning pathway...</span>
      </div>
    );
  }

  const { completionPercentage, totalTopics, completedTopics, solvedPYQs, totalPYQTarget } = getOverallProgress();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-500 to-cyan-500 opacity-5 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
      </div>

      {/* Back button */}
      <Link
        href="/roadmaps"
        className="inline-flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-6 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to roadmaps
      </Link>

      {/* ROADMAP HERO HEADER BANNER */}
      <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md mb-8 flex flex-col md:flex-row justify-between gap-6">
        <div className="flex-grow space-y-4 max-w-4xl">
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
              {roadmap.category}
            </span>
            {roadmap.exam && (
              <span className="px-2.5 py-1 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                {roadmap.exam}
              </span>
            )}
          </div>
          
          <h1 className="text-2xl sm:text-3.5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {roadmap.title}
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {roadmap.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs font-semibold">
            <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>Duration: <span className="text-slate-800 dark:text-white">{roadmap.duration}</span></span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Study Time: <span className="text-slate-800 dark:text-white">{roadmap.estimated_time.split('|')[0].trim()}</span></span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
              <Trophy className="w-4 h-4 text-slate-400" />
              <span>Difficulty: <span className="text-slate-800 dark:text-white">{roadmap.difficulty}</span></span>
            </div>
          </div>
        </div>

        {/* Action Controls Sidebar inside header */}
        <div className="flex flex-row md:flex-col md:justify-center md:items-end justify-between items-center border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-850 pt-4 md:pt-0 md:pl-8 md:min-w-[200px]">
          <button
            onClick={handleSaveToggle}
            className={`w-full flex items-center justify-center space-x-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
              isSaved
                ? 'bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 text-emerald-600 dark:text-emerald-400'
                : 'bg-indigo-650 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-4 h-4" />
                <span>Saved to Dashboard</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save Roadmap</span>
              </>
            )}
          </button>

          {/* Quick Stats Summary */}
          <div className="hidden md:block w-full mt-6 text-center space-y-1">
            <div className="text-xs text-slate-400 dark:text-slate-500">Overall Progress</div>
            <div className="text-xl font-bold text-slate-800 dark:text-white">{completionPercentage}%</div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <div className="text-[10px] text-slate-500">{completedTopics} of {totalTopics} topics done</div>
          </div>
        </div>
      </div>

      {/* Mobile progress tracker */}
      <div className="block md:hidden bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4 shadow-md backdrop-blur-md mb-8">
        <div className="flex justify-between items-center mb-1 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-450">Overall Progress</span>
          <span className="font-bold text-indigo-600 dark:text-indigo-400">{completionPercentage}% ({completedTopics}/{totalTopics} topics)</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500" 
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
        {totalPYQTarget > 0 && (
          <div className="mt-2 text-[10px] font-medium text-slate-500 flex justify-between">
            <span>PYQs Solved: {solvedPYQs}</span>
            <span>Target: {totalPYQTarget}</span>
          </div>
        )}
      </div>

      {/* MONTHS / STAGES TIMELINE ACCORDION */}
      <div className="space-y-6">
        {stages.map((stage, index) => {
          const isExpanded = expandedStages[stage.id];
          const { completedCount, totalCount, percentage, pyqsSolved } = getStageStats(stage);
          const resources = resourcesByStage[stage.id] || [];

          return (
            <div
              key={stage.id}
              className={`rounded-2xl border transition-all duration-300 ${
                isExpanded
                  ? 'bg-white dark:bg-slate-900/50 border-indigo-500/20 shadow-xl'
                  : 'bg-white/60 dark:bg-slate-900/20 border-slate-200 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-900/30'
              }`}
            >
              {/* Header Toggle */}
              <div
                onClick={() => toggleStageExpand(stage.id)}
                className="flex items-center justify-between p-5 cursor-pointer select-none"
              >
                <div className="flex items-center space-x-4 flex-grow min-w-0 pr-4">
                  {/* Sequence Badge */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                    percentage === 100
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350'
                  }`}>
                    {index + 1}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug truncate">
                      {stage.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500 mt-0.5">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">{stage.stage_type} Stage</span>
                      <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                      <span>{completedCount}/{totalCount} Topics</span>
                      {stage.pyq_target > 0 && (
                        <>
                          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                          <span>{pyqsSolved} solved PYQs</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Progress bar / percent and expand arrow */}
                <div className="flex items-center space-x-4">
                  {/* Progress Badge */}
                  <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    percentage === 100
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : percentage > 0
                        ? 'bg-indigo-500/10 text-indigo-650 dark:text-indigo-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {percentage}%
                  </div>
                  
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="border-t border-slate-100 dark:border-slate-850 p-5 sm:p-6 space-y-6 animate-fadeIn">
                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {stage.description}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    
                    {/* Left Sub-Column: Checklist & Weekly milestones */}
                    <div className="space-y-6">
                      
                      {/* Topic Checklist */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <ListTodo className="w-4 h-4 text-indigo-500" />
                          Topic Checklist
                        </h4>
                        <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-250/50 dark:border-slate-850 rounded-2xl p-4 space-y-2.5 max-h-[300px] overflow-y-auto">
                          {stage.topic_checklist.map((topic) => {
                            const isCompleted = progressMap[stage.id]?.completed_topics.includes(topic) || false;
                            return (
                              <div
                                key={topic}
                                onClick={() => handleTopicToggle(stage, topic)}
                                className="flex items-start space-x-3 cursor-pointer p-1.5 rounded-lg hover:bg-slate-100/50 dark:hover:bg-slate-900/40 transition-colors"
                              >
                                <button className="flex-shrink-0 text-indigo-600 dark:text-indigo-400 mt-0.5">
                                  {isCompleted ? (
                                    <CheckSquare className="w-5 h-5 fill-indigo-600/10" />
                                  ) : (
                                    <Square className="w-5 h-5" />
                                  )}
                                </button>
                                <span className={`text-sm leading-tight transition-all ${
                                  isCompleted 
                                    ? 'text-slate-400 dark:text-slate-500 line-through' 
                                    : 'text-slate-800 dark:text-slate-200'
                                }`}>
                                  {topic}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Weekly Milestones */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <Milestone className="w-4 h-4 text-indigo-500" />
                          Weekly Plan
                        </h4>
                        <div className="relative border-l-2 border-indigo-150 dark:border-slate-800 pl-4 ml-2.5 space-y-4 py-2">
                          {stage.weekly_milestones.map((milestone, mIdx) => (
                            <div key={mIdx} className="relative">
                              {/* Left dot indicator */}
                              <div className="absolute -left-[23px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 border border-white dark:border-slate-900"></div>
                              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-350 leading-relaxed font-semibold">
                                {milestone}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Sub-Column: Resources & PYQs */}
                    <div className="space-y-6">
                      
                      {/* Learning Objectives */}
                      {stage.learning_objectives && stage.learning_objectives.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4 text-indigo-500" />
                            Learning Objectives
                          </h4>
                          <ul className="list-disc list-inside text-xs leading-relaxed text-slate-500 dark:text-slate-400 space-y-1.5 bg-slate-50/50 dark:bg-slate-950/20 p-4 border border-slate-200/50 dark:border-slate-850/50 rounded-2xl">
                            {stage.learning_objectives.map((obj, oIdx) => (
                              <li key={oIdx} className="marker:text-indigo-500 pl-1">{obj}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* PYQ Counter Tracker */}
                      {stage.pyq_target > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <Trophy className="w-4 h-4 text-indigo-500" />
                            Previous Years Questions (PYQ)
                          </h4>
                          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-850 rounded-2xl">
                            <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Target to practice:</div>
                              <div className="text-sm font-extrabold text-slate-800 dark:text-white">{stage.pyq_target} Questions</div>
                            </div>
                            
                            <div className="flex items-center space-x-3.5">
                              <button
                                onClick={() => handlePYQCounter(stage, false)}
                                className="w-9 h-9 rounded-xl border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              
                              <div className="text-center min-w-[40px]">
                                <div className="text-xs text-slate-400">Solved</div>
                                <div className="text-lg font-black text-indigo-600 dark:text-indigo-400 leading-none">{pyqsSolved}</div>
                              </div>
                              
                              <button
                                onClick={() => handlePYQCounter(stage, true)}
                                className="w-9 h-9 rounded-xl border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Resource Links */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <ExternalLink className="w-4 h-4 text-indigo-500" />
                          Recommended Resources
                        </h4>
                        <div className="grid grid-cols-1 gap-2.5">
                          {resources.map((res) => (
                            <a
                              key={res.id}
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 hover:border-indigo-500/30 dark:hover:bg-slate-850 hover:shadow-sm transition-all group"
                            >
                              <div className="min-w-0 pr-2">
                                <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                                  {res.resource_type}
                                </div>
                                <div className="text-sm font-semibold text-slate-850 dark:text-slate-200 truncate leading-snug">
                                  {res.title}
                                </div>
                              </div>
                              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex-shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
