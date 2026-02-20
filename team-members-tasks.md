# Team Members & Tasks

## Project: Social Network

---

## Member 1 — Frontend (Full)

**Role:** Frontend Developer

**Responsibilities:**

- Next.js project setup, routing, and page layout
- All UI pages:
  - Login & Registration forms
  - Home Feed
  - User Profile (public/private views)
  - Groups (browse, group page, events)
  - Chat (private messages & group chat)
  - Notifications
- WebSocket client integration for real-time chat & notifications
- Image/GIF upload UI
- Post creation with privacy selector (public, almost private, private)
- Comment system UI
- Follow/unfollow buttons and follow request handling UI
- Responsive design across all pages
- Frontend Dockerfile

**Key Deliverables:**

- [ ] Project setup (Next.js, folder structure, global styles)
- [ ] Auth pages (login, register with avatar upload)
- [ ] Feed page (post list, create post with privacy options)
- [ ] Profile page (user info, posts, followers/following lists, public/private toggle)
- [ ] Groups page (browse groups, group detail, create group, invite users)
- [ ] Group events (create event, going/not going)
- [ ] Chat UI (private 1-to-1 chat, group chat, emoji support)
- [ ] Notifications UI (visible on all pages, distinct from chat messages)
- [ ] WebSocket client (connect, send/receive messages & notifications)
- [ ] Frontend Dockerfile

---

## Member 2 — Backend: Auth, Users & Followers

**Role:** Backend Developer — Core User System

**Responsibilities:**

- Go project setup (server entry point, router, middleware structure)
- Registration endpoint (email, password, first name, last name, DOB, avatar, nickname, about me)
- Login endpoint with session/cookie creation
- Logout endpoint with session cleanup
- Session & cookie middleware (auth guard for protected routes)
- User profile endpoints (get profile, update profile, toggle public/private)
- Image upload handling (JPEG, PNG, GIF — store file on disk, save path in DB)
- Follow system:
  - Send follow request
  - Accept/decline follow request
  - Auto-follow for public profiles
  - Unfollow
  - Get followers/following lists
- Database migrations for: `users`, `sessions`, `followers`

**Key Deliverables:**

- [ ] Go project structure & server setup (`server.go`, router, middleware)
- [ ] SQLite connection & migration runner (`pkg/db/sqlite/sqlite.go`)
- [ ] Migration: `000001_create_users_table`
- [ ] Migration: `000002_create_sessions_table`
- [ ] Migration: `000003_create_followers_table`
- [ ] Auth endpoints (POST `/api/register`, POST `/api/login`, POST `/api/logout`)
- [ ] Session/cookie middleware
- [ ] User endpoints (GET `/api/users/:id`, PUT `/api/users/:id`, GET `/api/users`)
- [ ] Image upload endpoint (POST `/api/upload`)
- [ ] Follow endpoints (POST `/api/follow`, POST `/api/follow/accept`, POST `/api/follow/decline`, DELETE `/api/unfollow`, GET `/api/followers/:id`, GET `/api/following/:id`)
- [ ] Password hashing with bcrypt

---

## Member 3 — Backend: Posts, Groups & Notifications

**Role:** Backend Developer — Content & Social Features

**Responsibilities:**

- Posts CRUD with 3 privacy levels (public, almost private, private)
- Private post: selected followers picker endpoint
- Comments on posts (with optional image)
- Groups:
  - Create group (title, description)
  - Invite user to group
  - Accept/decline group invitation
  - Request to join group
  - Accept/decline join request (creator only)
  - Browse all groups
  - Group posts & comments (visible to members only)
- Group events:
  - Create event (title, description, date/time)
  - RSVP (going / not going)
- Notifications:
  - Follow request received (private profile)
  - Group invitation received
  - Group join request (for creator)
  - New group event (for members)
- Database migrations for: `posts`, `comments`, `groups`, `group_members`, `group_invitations`, `events`, `event_responses`, `notifications`

**Key Deliverables:**

- [ ] Migration: `000004_create_posts_table`
- [ ] Migration: `000005_create_comments_table`
- [ ] Migration: `000006_create_groups_table`
- [ ] Migration: `000007_create_group_members_table`
- [ ] Migration: `000008_create_group_invitations_table`
- [ ] Migration: `000009_create_events_table`
- [ ] Migration: `000010_create_event_responses_table`
- [ ] Migration: `000011_create_notifications_table`
- [ ] Post endpoints (POST `/api/posts`, GET `/api/posts`, GET `/api/posts/:id`, GET `/api/users/:id/posts`)
- [ ] Comment endpoints (POST `/api/posts/:id/comments`, GET `/api/posts/:id/comments`)
- [ ] Group endpoints (POST `/api/groups`, GET `/api/groups`, GET `/api/groups/:id`, POST `/api/groups/:id/invite`, POST `/api/groups/:id/join`, POST `/api/groups/:id/accept`, POST `/api/groups/:id/decline`)
- [ ] Group post endpoints (POST `/api/groups/:id/posts`, GET `/api/groups/:id/posts`)
- [ ] Event endpoints (POST `/api/groups/:id/events`, GET `/api/groups/:id/events`, POST `/api/events/:id/rsvp`)
- [ ] Notification endpoints (GET `/api/notifications`, PUT `/api/notifications/:id/read`)

---

## Member 4 — Backend: Chat, WebSockets & Docker

**Role:** Backend Developer — Real-time & DevOps

**Responsibilities:**

- WebSocket server setup using Gorilla WebSocket
- Private messaging (1-to-1 chat):
  - Only allowed if at least one user follows the other
  - Real-time delivery via WebSocket
- Group chat:
  - All group members can send/receive messages
  - Real-time delivery via WebSocket
- Emoji support in messages
- Real-time notification delivery via WebSocket (push notifications from Member 3's notification system to connected clients)
- Online/offline user status tracking
- Docker setup:
  - Backend Dockerfile
  - Frontend Dockerfile (coordinate with Member 1)
  - `docker-compose.yml` for both containers
  - Port configuration and container communication
- Database migrations for: `messages`, `conversations`

**Key Deliverables:**

- [ ] Migration: `000012_create_conversations_table`
- [ ] Migration: `000013_create_messages_table`
- [ ] WebSocket hub (connection manager, broadcast, rooms)
- [ ] WebSocket endpoint (GET `/api/ws`)
- [ ] Private chat: send/receive messages in real-time
- [ ] Group chat: send/receive messages in group rooms
- [ ] Chat history endpoints (GET `/api/conversations`, GET `/api/conversations/:id/messages`)
- [ ] Real-time notification push via WebSocket
- [ ] Backend Dockerfile
- [ ] Frontend Dockerfile
- [ ] `docker-compose.yml`

---

## Shared Responsibilities

All members should:

- Follow the agreed API contract (endpoints, request/response formats)
- Write clean, documented code
- Test their own features before merging
- Communicate blockers early

## Coordination Notes

- **Member 2** sets up the Go project structure first — others build on top
- **Member 1** and backend members should agree on API response formats early
- **Member 4** needs **Member 3**'s notification system to push real-time notifications
- Migration numbering must be coordinated to avoid conflicts
