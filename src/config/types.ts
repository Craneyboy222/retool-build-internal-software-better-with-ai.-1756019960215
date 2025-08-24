/* TypeScript types */

export type User = {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
};

export type Project = {
  id: number;
  userId: number;
  name: string;
  description: string;
};

export type Tool = {
  id: number;
  projectId: number;
  name: string;
  type: string;
  configuration: Record<string, any>;
};

// Additional types can be added as needed.