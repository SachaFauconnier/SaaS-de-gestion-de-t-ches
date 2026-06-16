export interface User {
  id: string;
  email: string;

  name?: string;

  firstName?: string;
  lastName?: string;

  avatar?: string;
  role?: string;
  createdAt?: string;
}

export interface Project {
  id: string;

  title: string;
  description: string;

  _count?: {
    tasks: number;
  };

  progress?: number;
  completedTasks?: number;
  totalTasks?: number;

  contributors: User[];

  members?: {
    id: string;
    role: string;
    user: User;
  }[];

  owner: User;

  createdAt: string;
  updatedAt: string;
}

export interface TaskAssignee {
  id: string;
  assignedAt: string;
  user: User;
}

export interface Task {
  id: string;

  title: string;
  description: string;

  status:
    | "TODO"
    | "IN_PROGRESS"
    | "DONE";

  projectId: string;

  project?: {
    id: string;
    name: string;
  };

  assignees: TaskAssignee[];

  dueDate: string;

  comments?: Comment[];

  createdAt: string;
  updatedAt: string;
}
export interface Comment {
  id: string;

  content: string;

  author: User;

  taskId: string;

  createdAt: string;
}

export interface AuthState {
  user: User | null;

  loading: boolean;

  login: (
    email: string,
    password: string
  ) => Promise<void>;

  register: (
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ) => Promise<void>;

  logout: () => void;

  updateProfile: (
    data: Partial<User>
  ) => Promise<void>;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface LoginResponse {
  user: User;
}

export interface RegisterResponse {
  user: User;
}