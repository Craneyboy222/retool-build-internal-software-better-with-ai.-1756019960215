#!/bin/bash

# Build script to compile frontend and prepare backend

# Build frontend
echo "Building frontend..."
(cd frontend && npm run build)

# Prepare backend
echo "Building backend..."
(cd backend && npm run build)

# Completion message
echo "Build completed successfully!"