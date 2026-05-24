 Event Management Platform

A modern and user-friendly **Event Management Application**.  
This project allows users to create, publish, pause, archive, and manage events, while also tracking participants.  
Backend is built with Spring Boot (H2 database), and Frontend with Angular.

---

##  Backend Features
- **Spring Boot REST API**
-  Endpoints for:
  - Event creation, update, deletion
  - Event status management (publish, pause, archive)
  - Participant management (`/event/{id}/participants`)
  - Authentication (`/auth/login`, `/auth/register`)
-  **Database:** H2 (in-memory, lightweight, ideal for development)
-  Session-based authentication
-  Pagination support for events and participants
-  Clear separation of controller, service, and entity layers

- Frontend Features
 Angular 17 standalone components
 Modern UI with Bootstrap + Angular Material
 Featured Events (bento grid layout)
 Event list with category filters
 Dashboard with statistics (total events, published, paused, archived, participants)
 Login & Register pages with form validation
