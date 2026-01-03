export enum TodoPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  URGENT = "urgent",
}

export enum TodoCategory {
  PERSONAL = "personal",
  WORK = "work",
  SHOPPING = "shopping",
  HEALTH = "health",
  OTHER = "other",
}

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TodoPriority;
  category: TodoCategory;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTodoDto {
  title: string;
  description?: string;
  priority?: TodoPriority;
  category?: TodoCategory;
  dueDate?: Date;
}

export interface UpdateTodoDto {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: TodoPriority;
  category?: TodoCategory;
  dueDate?: Date;
}

export interface TodoFilter {
  completed?: boolean;
  priority?: TodoPriority;
  category?: TodoCategory;
  searchTerm?: string;
}
