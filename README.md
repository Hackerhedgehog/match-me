# Match-Me

Match-Me is a full-stack matchmaking and real-time chat application aimed at gamers.  
Users can register, build profiles, discover matches based on shared interests and location, and chat in real time.

## Features

- JWT-based user registration and authentication
- Profile creation with interests and preferences
- Matchmaking using biographical data, played games, and location
- Real-time chat for matched users via WebSockets

## What the App Can Do

- Create and authenticate user accounts with token-based security.
- Let users build a gamer-focused profile (bio, preferences, interests, profile image).
- Recommend potential matches based on profile compatibility and location-aware data.
- Support connection requests (send, accept, reject) before opening chat access.
- Provide private one-to-one messaging between connected users.
- Load chat history with pagination and keep new messages real-time.
- Expose profile and recommendation data for frontend-driven matchmaking flows.
- Serve user profile images from the backend for rendering in cards and chats.

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Axios
- Bootstrap / React-Bootstrap
- SockJS + STOMP client for chat

### Backend

- Java 21
- Spring Boot 3.4.4
- Spring Web, Spring Security, Spring Data JPA
- JWT (`jjwt`)
- Spring WebSocket
- PostgreSQL
- Hibernate Spatial + JTS

## Project Structure

```text
match-me/
├── backend/                  # Spring Boot backend
│   ├── pom.xml
│   └── src/main/java/com/example/demo/
│       ├── constraints/
│       ├── dTOs/
│       ├── entities/
│       ├── exceptions/
│       ├── repositories/
│       ├── restControllers/
│       ├── security/
│       ├── services/
│       ├── socketControllers/
│       ├── utilities/
│       ├── validators/
│       ├── webSocket/
│       └── DemoApplication.java
├── frontend/                 # React + Vite frontend
│   ├── package.json
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── providers/
│       ├── styles/
│       ├── types/
│       ├── utils/
│       ├── App.tsx
│       └── main.tsx
└── README.md
```

## Prerequisites

- Node.js 18+
- npm
- Java 21
- Maven
- PostgreSQL

## Environment Configuration

Create `backend/src/main/resources/application.properties` and configure:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/match_me
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

server.port=8080
jwt.secret=put-whatever-you-want-here-for-jwt-encryption
```

## Getting Started

### 1) Start Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs on [http://localhost:8080](http://localhost:8080).

### 2) Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on [http://localhost:5173](http://localhost:5173).

## Frontend Scripts

From `frontend/`:

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint

## API Endpoint Overview

Base URL (local): `http://localhost:8080`

### Authentication

- `POST /auth/login` - authenticate user and return JWT/auth payload.
- `POST /auth/test/login?id={id}` - development/testing login shortcut.

### Users

- `POST /users/register` - create a new user account.
- `GET /users` - get current authenticated user data.
- `PATCH /users` - update current user base fields.
- `DELETE /users` - delete current authenticated user.
- `GET /users/all?page={page}&size={size}` - list users (paginated).
- `GET /users/profile` - get current user profile details.
- `PATCH /users/profile` - update current user profile.
- `GET /users/profilePicture` - get current user profile picture.
- `GET /users/interestsVector` - get current user interests vector.
- `GET /users/recommendation` - get filtered profile recommendations.

### Connections (Match Flow)

- `GET /connections/userConnections` - grouped connection data.
- `GET /connections/connectionRequests` - pending incoming requests.
- `GET /connections/connections` - accepted/mutual connections.
- `POST /connections/send?receiverProfileId={id}` - send connection request.
- `POST /connections/accept?senderProfileId={id}` - accept request.
- `POST /connections/reject?otherProfileId={id}` - reject request.
- `GET /connections/rejected` - development-only rejected list.

### Messages

- `GET /messages?otherUserProfileId={id}&page={page}&size={size}` - paginated direct message history between users.

### Games

- `GET /games` - list available games used for profile matching/preferences.

### Images

- `GET /images/{userId}` - retrieve a user's profile image bytes.

### Requirement/Compatibility Helper Endpoints (`/req`)

- `GET /req/recommendations` - recommendation profile IDs.
- `GET /req/connections` - connected user IDs.
- `GET /req/users/{id}` - lightweight user compatibility payload.
- `GET /req/users/{id}/profile` - profile payload for a specific user.
- `GET /req/users/{id}/bio` - bio/preference payload.
- `GET /req/users/{id}/picture` - profile picture payload (base64).

### WebSocket (Real-Time Chat)

- STOMP message destination: `/app/send` - send chat message.
- STOMP message destination: `/app/read` - mark messages as read.
- User queue subscription: `/user/queue/messages` - incoming chat messages.
- User queue subscription: `/user/queue/notifications/read` - read receipts.

## Usage

1. Open the frontend in your browser.
2. Register a new account or log in.
3. Complete your profile.
4. Browse matches and start chatting in real time.

