ALTER TABLE Users ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'user', 'guest'));
ALTER TABLE Tools ADD CONSTRAINT chk_type CHECK (type IN ('ai', 'api', 'ui'));
ALTER TABLE Connections ADD CONSTRAINT chk_type CHECK (type IN ('database', 'api', 'service'));
ALTER TABLE Templates ADD CONSTRAINT uc_name UNIQUE (userId, name);