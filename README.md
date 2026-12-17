# Dinesh C — MERN Portfolio

Clean MERN stack portfolio with an animated public site and an admin CMS for dynamic project photos and content.

## Stack

- **MongoDB** — projects, site content, messages, admin
- **Express** — REST API, JWT auth, image uploads
- **React + Vite + TypeScript** — animated portfolio + admin UI
- **Node.js** — server runtime

## Features

- Highly animated, responsive public portfolio
- Admin login with protected sidebar dashboard
- Dynamic project CRUD with photo upload
- Editable site content (hero, about, skills, contact, hero image)
- Contact form messages inbox

## Setup

### 1. Requirements

- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`)

### 2. Install

```bash
cd dinesh-c-portfolio
npm run install:all
```

### 3. Environment

`server/.env` is already created with defaults:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/dinesh_portfolio
JWT_SECRET=dinesh_portfolio_jwt_secret_change_me
ADMIN_EMAIL=admin@dinesh.com
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:5173
```

### 4. Seed admin + sample projects

```bash
npm run seed
```

### 5. Run

Terminal 1 — API:

```bash
npm run dev:server
```

Terminal 2 — Client:

```bash
npm run dev:client
```

- Portfolio: http://localhost:5173
- Admin: http://localhost:5173/admin/login
- API: http://localhost:5000/api/health

## Admin credentials

- Email: `admin@dinesh.com`
- Password: `admin123`

## Project structure

```
dinesh-c-portfolio/
  client/   React portfolio + admin
  server/   Express API + Mongo models + uploads
```
