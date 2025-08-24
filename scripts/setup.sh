#!/bin/bash

# Setup script for initializing the development environment

# Ensure all necessary tools are installed
echo "Checking for required tools..."
which node > /dev/null || { echo "Node.js is not installed. Please install it from https://nodejs.org/"; exit 1; }
which npm > /dev/null || { echo "npm is not installed. Please install it with Node.js."; exit 1; }
which docker > /dev/null || { echo "Docker is not installed. Please install it from https://www.docker.com/"; exit 1; }

# Install dependencies
echo "Installing backend dependencies..."
(cd backend && npm install)

echo "Installing frontend dependencies..."
(cd frontend && npm install)

# Set up environment variables
echo "Setting up environment variables..."
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Completion message
echo "Setup completed successfully!"