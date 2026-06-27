# Vibe Hosting

Basic Next.js app connected to Postgres.

## Features

- DB connection status check
- Visitor counter (increments on every page load)
- Todo list (CRUD)

## Setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your Postgres connection string.
2. `npm install`
3. `npm run dev`

Tables (`visits`, `todos`) are created automatically on first request.

## Deploy

Set the `DATABASE_URL` environment variable on your hosting platform and deploy from this repo. No build-time DB access is required.
