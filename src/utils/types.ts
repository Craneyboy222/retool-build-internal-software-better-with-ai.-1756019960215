export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Project {
  id: number;
  userId: number;
  name: string;
  description: string;
}

export interface Tool {
  id: number;
  projectId: number;
  name: string;
  type: string;
  configuration: object;
}

export interface Connection {
  id: number;
  userId: number;
  type: string;
  details: object;
}

export interface Template {
  id: number;
  userId: number;
  name: string;
  content: string;
}

export interface Log {
  id: number;
  userId: number;
  action: string;
  timestamp: Date;
}