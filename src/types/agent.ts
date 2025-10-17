export interface Agent {
  id: string;
  name: string;
  type: 'intake' | 'spin-up' | 'pm' | 'comms' | 'research' | 'launch' | 'handover' | 'support';
  status: 'active' | 'inactive' | 'error';
  description: string;
  capabilities: string[];
  created_at: string;
  updated_at: string;
}

export interface AgentActivity {
  id: string;
  agent_id: string;
  project_id: string;
  type: 'task_created' | 'task_completed' | 'deployment' | 'meeting_processed' | 'document_generated' | 'error';
  description: string;
  metadata: Record<string, any>;
  created_at: string;
  agent: {
    id: string;
    name: string;
    type: Agent['type'];
  };
}

export interface IntakeSession {
  id: string;
  session_id: string;
  status: 'active' | 'completed' | 'abandoned';
  lead_data: Record<string, any>;
  conversation_history: ConversationMessage[];
  proposal_draft?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export interface ConversationMessage {
  id: string;
  session_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface Lead {
  id: string;
  session_id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  project_description: string;
  budget_range?: string;
  timeline?: string;
  requirements: string[];
  status: 'new' | 'qualified' | 'proposal_sent' | 'signed' | 'rejected';
  created_at: string;
  updated_at: string;
  proposal_sent_at?: string;
  signed_at?: string;
}