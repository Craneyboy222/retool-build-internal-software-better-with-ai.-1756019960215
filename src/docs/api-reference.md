# API Reference

This document provides a detailed reference for the API endpoints available in our enterprise application.

## Authentication

### POST /api/login
Authenticate users and retrieve a JWT token.

- **Request**
  - Method: POST
  - URL: `/api/login`
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "email": "user@example.com",
      "password": "userpassword"
    }
    ```

- **Response**
  - Status: 200 OK
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "token": "jwt.token.here"
    }
    ```

## Projects

### GET /api/projects
Retrieve a list of projects.

- **Request**
  - Method: GET
  - URL: `/api/projects`
  - Headers: `Authorization: Bearer <token>`

- **Response**
  - Status: 200 OK
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    [
      {
        "id": 1,
        "userId": 1,
        "name": "Project Name",
        "description": "Project Description"
      }
    ]
    ```

### POST /api/projects
Create a new project.

- **Request**
  - Method: POST
  - URL: `/api/projects`
  - Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
  - Body:
    ```json
    {
      "name": "New Project",
      "description": "Description of the project"
    }
    ```

- **Response**
  - Status: 201 Created
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "id": 2,
      "userId": 1,
      "name": "New Project",
      "description": "Description of the project"
    }
    ```

## Tools

### GET /api/tools
Retrieve a list of tools associated with a project.

- **Request**
  - Method: GET
  - URL: `/api/tools`
  - Headers: `Authorization: Bearer <token>`

- **Response**
  - Status: 200 OK
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    [
      {
        "id": 1,
        "projectId": 1,
        "name": "Tool Name",
        "type": "Tool Type",
        "configuration": {}
      }
    ]
    ```

### POST /api/tools
Add a new tool to a project.

- **Request**
  - Method: POST
  - URL: `/api/tools`
  - Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
  - Body:
    ```json
    {
      "projectId": 1,
      "name": "New Tool",
      "type": "Tool Type",
      "configuration": {}
    }
    ```

- **Response**
  - Status: 201 Created
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "id": 2,
      "projectId": 1,
      "name": "New Tool",
      "type": "Tool Type",
      "configuration": {}
    }
    ```

## Connections

### GET /api/connections
Retrieve a list of connections.

- **Request**
  - Method: GET
  - URL: `/api/connections`
  - Headers: `Authorization: Bearer <token>`

- **Response**
  - Status: 200 OK
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    [
      {
        "id": 1,
        "userId": 1,
        "type": "Connection Type",
        "details": {}
      }
    ]
    ```

### POST /api/connections
Create a new connection.

- **Request**
  - Method: POST
  - URL: `/api/connections`
  - Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
  - Body:
    ```json
    {
      "type": "New Connection Type",
      "details": {}
    }
    ```

- **Response**
  - Status: 201 Created
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "id": 2,
      "userId": 1,
      "type": "New Connection Type",
      "details": {}
    }
    ```

## Templates

### GET /api/templates
Retrieve a list of templates.

- **Request**
  - Method: GET
  - URL: `/api/templates`
  - Headers: `Authorization: Bearer <token>`

- **Response**
  - Status: 200 OK
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    [
      {
        "id": 1,
        "userId": 1,
        "name": "Template Name",
        "content": "Template Content"
      }
    ]
    ```

### POST /api/templates
Create a new template.

- **Request**
  - Method: POST
  - URL: `/api/templates`
  - Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
  - Body:
    ```json
    {
      "name": "New Template",
      "content": "Template Content"
    }
    ```

- **Response**
  - Status: 201 Created
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "id": 2,
      "userId": 1,
      "name": "New Template",
      "content": "Template Content"
    }
    ```

## Logs

### GET /api/logs
Retrieve logs for auditing purposes.

- **Request**
  - Method: GET
  - URL: `/api/logs`
  - Headers: `Authorization: Bearer <token>`

- **Response**
  - Status: 200 OK
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    [
      {
        "id": 1,
        "userId": 1,
        "action": "Action performed",
        "timestamp": "2023-01-01T00:00:00Z"
      }
    ]
    ```