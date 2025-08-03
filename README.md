# 📝 Task Management System

A full-stack **Task Management System** designed to create, update, delete, and track tasks efficiently.  
You can run the project using **Docker Compose** or directly with **Node.js (npm run dev)**.

---

## 📌 Features

- Create, read, update, and delete (CRUD) tasks.
- RESTful API endpoints for task management.
- Persistent data storage using PostgreSQL.
- Redis for caching and background job processing.
- Express.js backend with modular routes and controllers.
- Postman collection included for easy API testing.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    Client[Client (Postman / Frontend App)]
    API[Express.js API Server]
    DB[(PostgreSQL Database)]
    Cache[(Redis Cache)]
    Queue[(Bull Queue for Email Dispatch)]

    Client -->|HTTP Requests| API
    API -->|Read/Write| DB
    API -->|Cache Tasks| Cache
    API -->|Queue Jobs| Queue
    Queue -->|Processes Tasks| API
