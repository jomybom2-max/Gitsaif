export type Tab = 'dashboard' | 'calendar' | 'notes' | 'settings' | 'pricing';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  category?: string;
  tags: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

export interface Event {
  id: string;
  title: string;
  location?: string;
  startTime: string;
  endTime?: string;
  date: string;
  tags: string[];
  description?: string;
  color: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  tags: string[];
  color?: string;
  isPinned?: boolean;
}
