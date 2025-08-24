#!/bin/bash

# Database seeding script using Sequelize CLI

# Run seeders
echo "Running database seeders..."
(cd backend && npx sequelize-cli db:seed:all)

# Completion message
echo "Database seeding completed successfully!"