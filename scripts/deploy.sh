#!/bin/bash

# Deployment script to build and deploy the application using Docker and Kubernetes

# Build Docker images
echo "Building Docker images..."
docker build -t enterprise-app-backend ./backend
docker build -t enterprise-app-frontend ./frontend

# Push Docker images to registry (assumes login already done)
echo "Pushing Docker images to registry..."
docker tag enterprise-app-backend:latest <your-registry>/enterprise-app-backend:latest
docker tag enterprise-app-frontend:latest <your-registry>/enterprise-app-frontend:latest
docker push <your-registry>/enterprise-app-backend:latest
docker push <your-registry>/enterprise-app-frontend:latest

# Apply Kubernetes configurations
echo "Deploying to Kubernetes..."
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

# Completion message
echo "Deployment completed successfully!"