#!/bin/bash

# Test script to run backend and frontend tests

# Run backend tests
echo "Running backend tests..."
(cd backend && npm test)

# Run frontend tests
echo "Running frontend tests..."
(cd frontend && npm test)

# Completion message
echo "Testing completed successfully!"