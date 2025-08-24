export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  description: string;
}

export interface Tool {
  id: string;
  projectId: string;
  name: string;
  type: string;
  configuration: string;
}

export interface Connection {
  id: string;
  userId: string;
  type: string;
  details: string;
}

export interface Template {
  id: string;
  userId: string;
  name: string;
  content: string;
}

export interface Log {
  id: string;
  userId: string;
  action: string;
  timestamp: Date;
}