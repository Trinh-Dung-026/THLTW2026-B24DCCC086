export type TaskStatus = 'todo' | 'inProgress' | 'done';

export type TaskPriority = 'Cao' | 'Trung bình' | 'Thấp';

export interface Task {
  id: string;
  name: string;
  description?: string;
  deadline: string; 
  priority: TaskPriority;
  status: TaskStatus;
  tags?: string[];
}