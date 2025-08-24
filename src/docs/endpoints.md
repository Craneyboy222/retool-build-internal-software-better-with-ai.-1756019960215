# API Endpoints Documentation

## Authentication

### POST /api/login
- **Description**: Authenticate user
- **Request Body**:
  - `email` (string): User email
  - `password` (string): User password
- **Responses**:
  - `200 OK`: Returns a JWT token
  - `401 Unauthorized`: Invalid credentials

## Projects

### GET /api/projects
- **Description**: Retrieve list of projects
- **Responses**:
  - `200 OK`: Returns a list of projects

### POST /api/projects
- **Description**: Create a new project
- **Request Body**:
  - `name` (string): Project name
  - `description` (string): Project description
- **Responses**:
  - `201 Created`: Project created successfully

## Tools

### GET /api/tools
- **Description**: Retrieve list of tools
- **Responses**:
  - `200 OK`: Returns a list of tools

### POST /api/tools
- **Description**: Add a new tool to a project
- **Request Body**:
  - `name` (string): Tool name
  - `type` (string): Tool type
  - `configuration` (object): Tool configuration
- **Responses**:
  - `201 Created`: Tool added successfully

## Connections

### GET /api/connections
- **Description**: Retrieve list of connections
- **Responses**:
  - `200 OK`: Returns a list of connections

### POST /api/connections
- **Description**: Create a new connection
- **Request Body**:
  - `type` (string): Connection type
  - `details` (object): Connection details
- **Responses**:
  - `201 Created`: Connection created successfully

## Templates

### GET /api/templates
- **Description**: Retrieve list of templates
- **Responses**:
  - `200 OK`: Returns a list of templates

### POST /api/templates
- **Description**: Create a new template
- **Request Body**:
  - `name` (string): Template name
  - `content` (string): Template content
- **Responses**:
  - `201 Created`: Template created successfully

## Logs

### GET /api/logs
- **Description**: Retrieve logs
- **Responses**:
  - `200 OK`: Returns logs
