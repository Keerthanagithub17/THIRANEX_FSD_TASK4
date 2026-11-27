# InkSpace — Blog Platform

A full-stack blogging platform built with React, Vite, Node.js, Express and MySQL.

## Features

- User registration and login with hashed passwords and JWT authentication
- Create, read, update and delete blog posts
- Comment on posts and delete your own comments
- Dashboard for managing your own posts
- Search posts by title, content, author or category
- Responsive layout

## Requirements

- Node.js 18+
- MySQL 8+
- npm

## 1. Database setup

1. Start MySQL / MySQL Workbench.
2. Open `database/schema.sql`.
3. Execute the complete SQL script. It creates the `blog_platform` database and tables.

## 2. Backend setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend` by copying `.env.example`. Update `DB_USER`, `DB_PASSWORD`, and set a long random `JWT_SECRET`.

Example:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=blog_platform
JWT_SECRET=use_a_long_random_secret_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
```

Optionally create `frontend/.env` from `.env.example`. The default API URL is `http://localhost:5000/api`.

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (JWT required)

### Posts

- `GET /api/posts`
- `GET /api/posts/:id`
- `GET /api/posts/mine` (JWT required)
- `POST /api/posts` (JWT required)
- `PUT /api/posts/:id` (JWT required; owner only)
- `DELETE /api/posts/:id` (JWT required; owner only)

### Comments

- `POST /api/posts/:postId/comments` (JWT required)
- `DELETE /api/comments/:id` (JWT required; owner only)

## Notes

- Never commit `.env` files or real credentials.
- The project uses localStorage for the JWT in this learning/demo version. For production, consider secure, HTTP-only cookies, rate limiting, input sanitization, CSRF protections where applicable, and stricter validation.
- The `categories` table is included for the database design; the current post form stores the selected category name directly in `posts.category`.
