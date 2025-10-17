export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';
  organization_id: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  started_at?: string;
  completed_at?: string;
  client_name?: string;
  client_email?: string;
  budget?: number;
  timeline_days?: number;
  repository_url?: string;
  staging_url?: string;
  production_url?: string;
  tags: string[];
  metadata: Record<string, any>;
}

export interface CreateProjectInput {
  name: string;
  description: string;
  client_name?: string;
  client_email?: string;
  budget?: number;
  timeline_days?: number;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface UpdateProjectInput {
  id: string;
  name?: string;
  description?: string;
  status?: Project['status'];
  client_name?: string;
  client_email?: string;
  budget?: number;
  timeline_days?: number;
  repository_url?: string;
  staging_url?: string;
  production_url?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface ProjectMember {
  id: string;
  project_id: string;
  user_id: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  joined_at: string;
  user: {
    id: string;
    full_name: string;
    email: string;
    avatar_url?: string;
  };
}

export interface ProjectActivity {
  id: string;
  project_id: string;
  user_id: string;
  type: 'created' | 'updated' | 'status_changed' | 'member_added' | 'member_removed' | 'deployed' | 'completed';
  description: string;
  metadata: Record<string, any>;
  created_at: string;
  user: {
    id: string;
    full_name: string;
    avatar_url?: string;
  };
}