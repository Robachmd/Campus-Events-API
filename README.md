# Campus Events API

A RESTful API built with **NestJS and TypeScript** for managing campus events and their sessions.

The API allows users to create events, retrieve event information, filter and sort events, manage pagination, and access sessions associated with each event.

## Features

- Create new campus events
- Retrieve all events
- Retrieve a single event by ID
- Filter events by category, location, and publication status
- Sort events by title or event date
- Paginate event results
- Retrieve upcoming events
- Retrieve sessions belonging to an event
- Retrieve a specific session
- Input validation using DTOs

## Technologies Used

- **NestJS** – Backend framework
- **TypeScript** – Programming language
- **class-validator** – Request validation
- **class-transformer** – Data transformation
- **In-memory storage** – Stores events and sessions using JavaScript Maps

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/Robachmd/Campus-Events-API.git
```

### 2. Navigate to the project folder

```bash
cd Campus-Events-API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run start:dev
```

The API will run at:

```text
http://localhost:3000/api
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Get all events |
| GET | `/api/events/:id` | Get an event by ID |
| POST | `/api/events` | Create a new event |
| GET | `/api/events/upcoming` | Get upcoming events |
| GET | `/api/events/:id/sessions` | Get sessions for an event |
| GET | `/api/events/:id/sessions/:sessionId` | Get a specific session |

## Filtering, Sorting, and Pagination

The events endpoint supports query parameters.

**Examples:**

Get events by category:

```text
GET /api/events?category=technology
```

Filter by location:

```text
GET /api/events?location=Main Campus
```

Filter published events:

```text
GET /api/events?isPublished=true
```

Sort events by title:

```text
GET /api/events?sortBy=title&order=asc
```

Sort by event date:

```text
GET /api/events?sortBy=eventDate&order=desc
```

Paginate results:

```text
GET /api/events?page=1&limit=5
```

Combine multiple filters:

```text
GET /api/events?category=technology&isPublished=true&sortBy=title&order=asc&page=1&limit=5
```

## Example Event

```json
{
  "id": "evt-101",
  "title": "Technology Workshop",
  "description": "A workshop about modern technologies.",
  "location": "Main Campus",
  "eventDate": "2026-12-04",
  "category": "technology",
  "isPublished": true
}
```

## Storage

This project currently uses **in-memory storage** with JavaScript Maps.

This means:
- Events and sessions are stored while the server is running.
- Data is not permanently saved.
- Restarting the server resets the data to the initial seed data.

## Project Structure

```text
src/
├── app.module.ts
├── main.ts
└── events/
    ├── dto/
    │   ├── create-event.dto.ts
    │   └── find-events-query.dto.ts
    ├── events.controller.ts
    ├── events.module.ts
    ├── events.repository.ts
    ├── events.seed.ts
    ├── events.service.ts
    └── events.types.ts
```

## Purpose

This project was developed as a backend practice project to understand REST API development, NestJS architecture, dependency injection, DTO validation, filtering, sorting, pagination, and relationships between events and sessions.
