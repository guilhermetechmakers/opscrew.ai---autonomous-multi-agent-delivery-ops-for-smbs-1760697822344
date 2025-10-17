export interface Task {
  id: string;
  project_id: string;
  sprint_id?: string;
  title: string;
  description: string;
  status: 'backlog' | 'todo' | 'in_progress' | 'review' | 'done' | 'blocked';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  type: 'feature' | 'bug' | 'chore' | 'research' | 'documentation';
  assignee_id?: string;
  reporter_id: string;
  estimate_hours?: number;
  actual_hours?: number;
  acceptance_criteria: string[];
  tags: string[];
  created_at: string;
  updated_at: string;
  started_at?: string;
  completed_at?: string;
  due_date?: string;
  assignee?: {
    id: string;
    full_name: string;
    avatar_url?: string;
  };
  reporter: {
    id: string;
    full_name: string;
    avatar_url?: string;
  };
}

export interface CreateTaskInput {
  project_id: string;
  sprint_id?: string;
  title: string;
  description: string;
  priority: Task['priority'];
  type: Task['type'];
  assignee_id?: string;
  estimate_hours?: number;
  acceptance_criteria?: string[];
  tags?: string[];
  due_date?: string;
}

export interface UpdateTaskInput {
  id: string;
  title?: string;
  description?: string;
  status?: Task['status'];
  priority?: Task['priority'];
  type?: Task['type'];
  assignee_id?: string;
  estimate_hours?: number;
  actual_hours?: number;
  acceptance_criteria?: string[];
  tags?: string[];
  due_date?: string;
}

export interface Sprint {
  id: string;
  project_id: string;
  name: string;
  description?: string;
  status: 'planning' | 'active' | 'completed' | 'cancelled';
  start_date: string;
  end_date: string;
  velocity?: number;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export interface CreateSprintInput {
  project_id: string;
  name: string;
  description?: string;
  start_date: string;
  end_date: string;
  velocity?: number;
}

export interface UpdateSprintInput {
  id: string;
  name?: string;
  description?: string;
  status?: Sprint['status'];
  start_date?: string;
  end_date?: string;
  velocity?: number;
}