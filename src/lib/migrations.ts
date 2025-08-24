export const migrations = [
  {
    name: 'CreateUsersTable',
    up: `CREATE TABLE IF NOT EXISTS Users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      role VARCHAR(50) NOT NULL
    )`,
    down: `DROP TABLE IF EXISTS Users`
  },
  {
    name: 'CreateProjectsTable',
    up: `CREATE TABLE IF NOT EXISTS Projects (
      id SERIAL PRIMARY KEY,
      userId INTEGER REFERENCES Users(id),
      name VARCHAR(100) NOT NULL,
      description TEXT
    )`,
    down: `DROP TABLE IF EXISTS Projects`
  },
  // Additional migrations can be added here.
];