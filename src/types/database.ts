/**
 * Represents a project in the system.
 */
export interface Project {
  /** Unique identifier for the project */
  id: string;
  /** User ID of the project owner */
  userId: string;
  /** Name of the project */
  name: string;
  /** Description of the project */
  description: string;
}

/**
 * Represents a tool in the system.
 */
export interface Tool {
  /** Unique identifier for the tool */
  id: string;
  /** Project ID to which the tool belongs */
  projectId: string;
  /** Name of the tool */
  name: string;
  /** Type of the tool */
  type: string;
  /** Configuration of the tool */
  configuration: any;
}

/**
 * Represents a connection in the system.
 */
export interface Connection {
  /** Unique identifier for the connection */
  id: string;
  /** User ID of the connection owner */
  userId: string;
  /** Type of the connection */
  type: string;
  /** Details of the connection */
  details: any;
}

/**
 * Represents a template in the system.
 */
export interface Template {
  /** Unique identifier for the template */
  id: string;
  /** User ID of the template owner */
  userId: string;
  /** Name of the template */
  name: string;
  /** Content of the template */
  content: string;
}

/**
 * Represents a log entry in the system.
 */
export interface Log {
  /** Unique identifier for the log entry */
  id: string;
  /** User ID related to the log entry */
  userId: string;
  /** Action logged */
  action: string;
  /** Timestamp of the log entry */
  timestamp: Date;
}