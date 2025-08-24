import { User, Project, Tool, Connection, Template, Log } from './models';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: User): Promise<void>;
  update(user: User): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ProjectRepository {
  findById(id: string): Promise<Project | null>;
  findByUserId(userId: string): Promise<Project[]>;
  create(project: Project): Promise<void>;
  update(project: Project): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ToolRepository {
  findById(id: string): Promise<Tool | null>;
  findByProjectId(projectId: string): Promise<Tool[]>;
  create(tool: Tool): Promise<void>;
  update(tool: Tool): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ConnectionRepository {
  findById(id: string): Promise<Connection | null>;
  findByUserId(userId: string): Promise<Connection[]>;
  create(connection: Connection): Promise<void>;
  update(connection: Connection): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface TemplateRepository {
  findById(id: string): Promise<Template | null>;
  findByUserId(userId: string): Promise<Template[]>;
  create(template: Template): Promise<void>;
  update(template: Template): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface LogRepository {
  findByUserId(userId: string): Promise<Log[]>;
  create(log: Log): Promise<void>;
}