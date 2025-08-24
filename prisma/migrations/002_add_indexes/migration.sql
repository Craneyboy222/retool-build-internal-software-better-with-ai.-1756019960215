CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_projects_userId ON Projects(userId);
CREATE INDEX idx_tools_projectId ON Tools(projectId);
CREATE INDEX idx_connections_userId ON Connections(userId);
CREATE INDEX idx_templates_userId ON Templates(userId);
CREATE INDEX idx_logs_userId ON Logs(userId);