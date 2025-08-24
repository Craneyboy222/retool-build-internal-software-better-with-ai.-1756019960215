/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in the pool
  min: 5, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // Time before an idle connection is closed
  connectionTimeoutMillis: 2000, // Time to wait for a connection before timing out
  ssl: true // Enforce SSL connections for security
};