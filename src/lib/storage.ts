import { supabase, hasSupabaseConfig } from './supabase';
import { UserProfile, UserProgress } from '../types';
import { SEED_ROADMAPS, SEED_STAGES } from './db-seed';

// Key names for LocalStorage
const STORAGE_KEYS = {
  USER: 'edupath_user',
  SAVED_ROADMAPS: 'edupath_saved_roadmaps',
  STAGE_PROGRESS: 'edupath_stage_progress',
};

// ----------------------------------------------------
// Authentication Functions
// ----------------------------------------------------

export async function getCurrentUser(): Promise<UserProfile | null> {
  if (hasSupabaseConfig && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      
      // Fetch profile info from the public.users table
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
        
      return {
        id: user.id,
        email: user.email || '',
        full_name: profile?.full_name || user.user_metadata?.full_name || 'EduPath User',
        avatar_url: profile?.avatar_url || user.user_metadata?.avatar_url || ''
      };
    } catch (e) {
      console.error('Error fetching Supabase user, using local fallback:', e);
    }
  }
  
  // Local storage fallback for Mock User
  if (typeof window !== 'undefined') {
    const localUser = localStorage.getItem(STORAGE_KEYS.USER);
    return localUser ? JSON.parse(localUser) : null;
  }
  return null;
}

export async function login(email: string, password?: string): Promise<{ user: UserProfile | null; error: string | null }> {
  if (hasSupabaseConfig && supabase && password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { user: null, error: error.message };
    if (data.user) {
      // Fetch profile
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single();
        
      const userProfile: UserProfile = {
        id: data.user.id,
        email: data.user.email || '',
        full_name: profile?.full_name || data.user.user_metadata?.full_name || 'EduPath User',
        avatar_url: profile?.avatar_url || ''
      };
      return { user: userProfile, error: null };
    }
  }
  
  // Mock login fallback
  if (typeof window !== 'undefined') {
    const mockUser: UserProfile = {
      id: 'mock-user-123',
      email: email,
      full_name: email.split('@')[0].toUpperCase(),
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80'
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
    return { user: mockUser, error: null };
  }
  return { user: null, error: 'Window context not available' };
}

export async function signup(email: string, password?: string, fullName?: string): Promise<{ user: UserProfile | null; error: string | null }> {
  const name = fullName || email.split('@')[0];
  if (hasSupabaseConfig && supabase && password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name }
      }
    });
    if (error) return { user: null, error: error.message };
    if (data.user) {
      // Profile is typically created via triggers, but we can return the profile structure directly
      const userProfile: UserProfile = {
        id: data.user.id,
        email: data.user.email || '',
        full_name: name,
        avatar_url: ''
      };
      return { user: userProfile, error: null };
    }
  }
  
  // Mock signup fallback
  if (typeof window !== 'undefined') {
    const mockUser: UserProfile = {
      id: 'mock-user-123',
      email: email,
      full_name: name,
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80'
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
    return { user: mockUser, error: null };
  }
  return { user: null, error: 'Window context not available' };
}

export async function logout(): Promise<void> {
  if (hasSupabaseConfig && supabase) {
    await supabase.auth.signOut();
  }
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.USER);
    // Optional: clear local progress on logout, or keep it. Let's keep it so user doesn't lose mock progress.
  }
}

// ----------------------------------------------------
// Saved Roadmaps Functions
// ----------------------------------------------------

export async function getSavedRoadmaps(): Promise<string[]> {
  const user = await getCurrentUser();
  if (!user) return [];

  if (hasSupabaseConfig && supabase) {
    try {
      const { data, error } = await supabase
        .from('user_saved_roadmaps')
        .select('roadmap_id')
        .eq('user_id', user.id);
        
      if (!error && data) {
        return data.map(item => item.roadmap_id);
      }
    } catch (e) {
      console.error('Supabase error getting saved roadmaps:', e);
    }
  }

  // Local storage fallback
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(`${STORAGE_KEYS.SAVED_ROADMAPS}_${user.id}`);
    return saved ? JSON.parse(saved) : [];
  }
  return [];
}

export async function saveRoadmap(roadmapId: string): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;

  if (hasSupabaseConfig && supabase) {
    try {
      const { error } = await supabase
        .from('user_saved_roadmaps')
        .insert({ user_id: user.id, roadmap_id: roadmapId });
      if (!error) return true;
    } catch (e) {
      console.error('Supabase error saving roadmap:', e);
    }
  }

  // Local storage fallback
  if (typeof window !== 'undefined') {
    const key = `${STORAGE_KEYS.SAVED_ROADMAPS}_${user.id}`;
    const saved = localStorage.getItem(key);
    const list: string[] = saved ? JSON.parse(saved) : [];
    if (!list.includes(roadmapId)) {
      list.push(roadmapId);
      localStorage.setItem(key, JSON.stringify(list));
    }
    return true;
  }
  return false;
}

export async function unsaveRoadmap(roadmapId: string): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;

  if (hasSupabaseConfig && supabase) {
    try {
      const { error } = await supabase
        .from('user_saved_roadmaps')
        .delete()
        .eq('user_id', user.id)
        .eq('roadmap_id', roadmapId);
      if (!error) return true;
    } catch (e) {
      console.error('Supabase error unsaving roadmap:', e);
    }
  }

  // Local storage fallback
  if (typeof window !== 'undefined') {
    const key = `${STORAGE_KEYS.SAVED_ROADMAPS}_${user.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      let list: string[] = JSON.parse(saved);
      list = list.filter(id => id !== roadmapId);
      localStorage.setItem(key, JSON.stringify(list));
    }
    return true;
  }
  return false;
}

// ----------------------------------------------------
// Progress Tracker Functions
// ----------------------------------------------------

export async function getRoadmapProgress(roadmapId: string): Promise<Record<string, UserProgress>> {
  const user = await getCurrentUser();
  if (!user) return {};

  if (hasSupabaseConfig && supabase) {
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .eq('roadmap_id', roadmapId);
        
      if (!error && data) {
        const progressMap: Record<string, UserProgress> = {};
        data.forEach(item => {
          progressMap[item.stage_id] = item;
        });
        return progressMap;
      }
    } catch (e) {
      console.error('Supabase error getting progress:', e);
    }
  }

  // Local storage fallback
  if (typeof window !== 'undefined') {
    const key = `${STORAGE_KEYS.STAGE_PROGRESS}_${user.id}`;
    const progressData = localStorage.getItem(key);
    if (progressData) {
      const allProgress: UserProgress[] = JSON.parse(progressData);
      const filtered = allProgress.filter(p => p.roadmap_id === roadmapId);
      const progressMap: Record<string, UserProgress> = {};
      filtered.forEach(p => {
        progressMap[p.stage_id] = p;
      });
      return progressMap;
    }
  }
  return {};
}

export async function saveStageProgress(
  roadmapId: string,
  stageId: string,
  completedTopics: string[],
  pyqsSolved: number,
  isCompleted: boolean
): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;

  if (hasSupabaseConfig && supabase) {
    try {
      // Upsert into Supabase user_progress
      const { error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: user.id,
          roadmap_id: roadmapId,
          stage_id: stageId,
          completed_topics: completedTopics,
          pyqs_solved: pyqsSolved,
          is_completed: isCompleted,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,stage_id'
        });
      if (!error) return true;
    } catch (e) {
      console.error('Supabase error upserting progress:', e);
    }
  }

  // Local storage fallback
  if (typeof window !== 'undefined') {
    const key = `${STORAGE_KEYS.STAGE_PROGRESS}_${user.id}`;
    const progressData = localStorage.getItem(key);
    const allProgress: UserProgress[] = progressData ? JSON.parse(progressData) : [];
    
    const index = allProgress.findIndex(p => p.stage_id === stageId);
    const newProgress: UserProgress = {
      id: index >= 0 ? allProgress[index].id : `prog-${stageId}-${Date.now()}`,
      user_id: user.id,
      roadmap_id: roadmapId,
      stage_id: stageId,
      completed_topics: completedTopics,
      pyqs_solved: pyqsSolved,
      is_completed: isCompleted,
      updated_at: new Date().toISOString()
    };

    if (index >= 0) {
      allProgress[index] = newProgress;
    } else {
      allProgress.push(newProgress);
    }
    
    localStorage.setItem(key, JSON.stringify(allProgress));
    return true;
  }
  return false;
}

// ----------------------------------------------------
// Learning Statistics Functions
// ----------------------------------------------------

export interface LearningStats {
  totalSavedRoadmaps: number;
  completedStagesCount: number;
  totalSolvedPYQs: number;
  totalCompletedTopics: number;
  overallCompletionRate: number; // percentage
  roadmapStats: Array<{
    roadmapId: string;
    title: string;
    category: string;
    completionPercentage: number;
    solvedPYQs: number;
    totalPYQTarget: number;
    completedStages: number;
    totalStages: number;
  }>;
}

export async function getLearningStats(): Promise<LearningStats> {
  const user = await getCurrentUser();
  const defaultStats: LearningStats = {
    totalSavedRoadmaps: 0,
    completedStagesCount: 0,
    totalSolvedPYQs: 0,
    totalCompletedTopics: 0,
    overallCompletionRate: 0,
    roadmapStats: []
  };
  
  if (!user) return defaultStats;

  const savedIds = await getSavedRoadmaps();
  if (savedIds.length === 0) return defaultStats;

  // Let's load the progress for each saved roadmap
  const roadmapStats = [];
  let totalStagesCount = 0;
  let completedStagesCount = 0;
  let totalSolvedPYQs = 0;
  let totalCompletedTopics = 0;

  for (const roadmapId of savedIds) {
    const roadmap = SEED_ROADMAPS.find(r => r.id === roadmapId);
    if (!roadmap) continue;

    const stages = SEED_STAGES.filter(s => s.roadmap_id === roadmapId);
    const progressMap = await getRoadmapProgress(roadmapId);

    let roadmapCompletedTopics = 0;
    let roadmapTotalTopics = 0;
    let roadmapSolvedPYQs = 0;
    let roadmapPYQTarget = 0;
    let roadmapCompletedStages = 0;

    stages.forEach(stage => {
      roadmapTotalTopics += stage.topic_checklist.length;
      roadmapPYQTarget += stage.pyq_target;
      totalStagesCount++;

      const progress = progressMap[stage.id];
      if (progress) {
        roadmapCompletedTopics += progress.completed_topics.length;
        roadmapSolvedPYQs += progress.pyqs_solved;
        if (progress.is_completed) {
          roadmapCompletedStages++;
          completedStagesCount++;
        }
      }
    });

    const completionPercentage = roadmapTotalTopics > 0 
      ? Math.round((roadmapCompletedTopics / roadmapTotalTopics) * 100)
      : 0;

    totalSolvedPYQs += roadmapSolvedPYQs;
    totalCompletedTopics += roadmapCompletedTopics;

    roadmapStats.push({
      roadmapId,
      title: roadmap.title,
      category: roadmap.category,
      completionPercentage,
      solvedPYQs: roadmapSolvedPYQs,
      totalPYQTarget: roadmapPYQTarget,
      completedStages: roadmapCompletedStages,
      totalStages: stages.length
    });
  }

  const overallCompletionRate = totalStagesCount > 0
    ? Math.round((completedStagesCount / totalStagesCount) * 100)
    : 0;

  return {
    totalSavedRoadmaps: savedIds.length,
    completedStagesCount,
    totalSolvedPYQs,
    totalCompletedTopics,
    overallCompletionRate,
    roadmapStats
  };
}
