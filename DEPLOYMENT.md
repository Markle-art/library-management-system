# Deployment Guide

This document describes how **The Reading Room — Library Management System** is deployed.

## 1. Deployment Architecture

The application uses three hosted services:

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | Hosts the React application |
| Backend | Render | Hosts the NestJS REST API |
| Database | Neon | Hosts the PostgreSQL database |

### Live Application URLs

- **Frontend:** https://library-management-system-wheat-eta.vercel.app/
- **Backend API:** https://library-management-system-2qbl.onrender.com
- **Books endpoint:** https://library-management-system-2qbl.onrender.com/books

## 2. Database Deployment — Neon

The application uses PostgreSQL hosted on Neon.

1. Create a PostgreSQL project on Neon.
2. Obtain the database connection string.
3. Configure the connection string as the `DATABASE_URL` environment variable in the backend hosting platform.
4. Keep database credentials private. Do not commit the connection string to GitHub.

Prisma ORM manages the database schema and migrations.

## 3. Backend Deployment — Render

The NestJS backend is deployed on Render using the project repository.

### Configuration

| Setting | Value |
|---|---|
| Repository | `Markle-art/library-management-system` |
| Root Directory | `api` |
| Build Command | `npm install --include=dev && npx prisma generate && npm run build` |
| Start Command | `npx prisma migrate deploy && npm run start:prod` |

### Environment Variables

Configure the following variables in the Render service settings:

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `NODE_ENV` | Set to `production` |

The JWT secret should be generated securely and must not be committed to the repository.

### Database Migrations

The backend start command runs:

```bash
npx prisma migrate deploy
```

This applies pending Prisma migrations to the production database before the application starts.

### Backend Verification

After deployment, the API was tested using:

```bash
curl.exe -i https://library-management-system-2qbl.onrender.com/books
```

The endpoint returned **HTTP 200 OK** with paginated book data, confirming that the deployed API could retrieve records from the database.

## 4. Frontend Deployment — Vercel

The React frontend is deployed on Vercel.

### Configuration

| Setting | Value |
|---|---|
| Repository | `Markle-art/library-management-system` |
| Root Directory | `client` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### Environment Variable

Configure this environment variable in the Vercel project settings:

| Variable | Value |
|---|---|
| `VITE_API_URL` | `https://library-management-system-2qbl.onrender.com` |

This allows the frontend to communicate with the deployed backend rather than a local development server.

After configuring environment variables, redeploy the frontend so the production build uses the correct API URL.

## 5. Post-Deployment Verification

The following checks were performed after deployment:

- The frontend deployed successfully and was accessible through its Vercel URL.
- The backend service started successfully on Render.
- The books API endpoint returned HTTP 200 OK.
- The API returned paginated book records from the production database.
- Frontend functionality was tested, including the book catalogue, search, book details, registration and login.

## 6. Deployment Considerations

- Environment variables containing credentials and secrets must remain private.
- Production database changes should be managed through Prisma migrations.
- The frontend must use the deployed backend URL through `VITE_API_URL`.
- Changes pushed to the connected GitHub repository can trigger new deployments through the hosting platforms.
- After deployment, frontend routes should also be checked by refreshing pages directly. If a React Router route returns a 404 on refresh, configure a Vercel rewrite to serve the application entry point.

## 7. Summary

The Library Management System is deployed using Vercel for the frontend, Render for the backend API, and Neon for PostgreSQL database hosting. This deployment makes the application publicly accessible while keeping the frontend, API and database independently hosted.
