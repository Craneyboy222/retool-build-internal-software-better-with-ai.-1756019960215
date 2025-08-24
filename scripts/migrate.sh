#!/bin/bash

# Database migration script using Sequelize CLI

# Run migrations
echo "Running database migrations..."
(cd backend && npx sequelize-cli db:migrate)

# Completion message
echo "Database migrations completed successfully!"