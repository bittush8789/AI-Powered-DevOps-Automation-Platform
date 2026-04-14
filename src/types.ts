export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Pipeline {
  id: string;
  projectId: string;
  name: string;
  status: 'success' | 'failed' | 'running' | 'pending';
  lastRun: string;
  type: 'github-actions' | 'gitlab-ci';
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  source: string;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  type: 'scaling' | 'cost' | 'security';
  impact: 'high' | 'medium' | 'low';
}
