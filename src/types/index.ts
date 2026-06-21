export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at?: string;
}

export interface Roadmap {
  id: string;
  title: string;
  category: string;
  exam?: string;
  duration: string;
  difficulty: string;
  estimated_time: string;
  description: string;
  is_featured: boolean;
  created_at?: string;
}

export interface RoadmapStage {
  id: string;
  roadmap_id: string;
  title: string;
  stage_type: 'Beginner' | 'Intermediate' | 'Advanced';
  sequence_order: number;
  description: string;
  learning_objectives: string[];
  weekly_milestones: string[];
  topic_checklist: string[];
  pyq_target: number;
}

export interface Resource {
  id: string;
  stage_id: string;
  title: string;
  resource_type: 'Playlist' | 'Notes' | 'NPTEL' | 'Video' | 'Website' | 'Book';
  url: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  roadmap_id: string;
  stage_id: string;
  completed_topics: string[]; // List of topic names checked off
  pyqs_solved: number;
  is_completed: boolean;
  updated_at: string;
}

export interface SavedRoadmap {
  id: string;
  user_id: string;
  roadmap_id: string;
  created_at: string;
}
