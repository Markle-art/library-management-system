# The Reading Room — Library Management System

A full-stack Library Management System built with **NestJS, React, Prisma ORM, and PostgreSQL**. The application provides book discovery, user authentication, borrowing workflows, reading lists, study-space reservations, and librarian administration.

**Live Application:** https://library-management-system-wheat-eta.vercel.app/

**Backend API:** https://library-management-system-2qbl.onrender.com

**GitHub Repository:** https://github.com/Markle-art/library-management-system

## Project Overview

The Reading Room is designed to improve access to library resources and make library operations easier for patrons and librarians.

The system supports two user roles:

- **Patron:** Browse books, maintain a reading list, request books, and reserve study spaces.
- **Librarian:** Manage books and genres, review borrowing requests, update borrowing statuses, and manage study-space bookings.

## Sustainable Development Goal Alignment

This project supports **United Nations Sustainable Development Goal 4 (Quality Education)**.

It contributes to this goal by providing a digital platform that makes educational resources easier to discover and access. Its borrowing workflow and study-space booking functionality also support organized access to learning materials and study facilities.

## Features

### Book Catalog
- Browse the library catalog.
- Search books by title or author.
- Filter books by genre.
- Paginated book listings.
- View individual book details.

### Authentication and Authorization
- User registration and login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Role-based access control for patrons and librarians.
- Protected librarian operations.

### Reading List
- Add books to a personal reading list.
- Remove books from the reading list.
- Prevent duplicate entries.
- Persist the reading list using browser local storage.

### Borrow Tracking
- Patrons can submit borrowing requests.
- Librarians can view borrowing requests.
- Librarians can approve or reject requests.
- Borrowing status can be updated through the borrowing lifecycle.
- Late returns can incur calculated fines.

### Study-Space Booking
- View available study spaces.
- Submit study-space booking requests.
- View bookings as a librarian.
- Update booking statuses.
- Prevent overlapping bookings for the same space.

### Librarian Dashboard
- Manage books.
- Manage genres.
- Review borrowing requests.
- Update borrowing statuses.
- Manage study-space bookings.

## Advanced Features

The project extends beyond a basic library catalog through its borrowing and study-space management workflows.

Two important capabilities are:

1. **Borrow lifecycle and fine calculation:** Borrowing requests can progress through different statuses, with fines calculated for overdue returns.
2. **Study-space conflict prevention:** The booking service checks for overlapping reservations to prevent conflicting bookings for the same study space.

## Technology Stack

| Technology | Purpose |
|---|---|
| NestJS | Backend application framework |
| TypeScript | Backend programming language |
| React | Frontend user interface |
| Vite | Frontend development and build tooling |
| Prisma ORM | Database modeling and queries |
| PostgreSQL | Relational database |
| JWT | Authentication |
| bcrypt | Password hashing |
| React Router | Frontend navigation |
| Jest | Backend testing |

## Project Structure

```text
library-management-system/
├── README.md
├── .gitignore
├── docs/
│   └── postman_collection.json
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── borrow-requests/
│   │   ├── bookings/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── .env.example
│   └── package.json
└── client/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    └── package.json
```

## Database Design

The application uses PostgreSQL with Prisma ORM.

The database includes the following main entities:

- **User:** Stores account information, password hashes, and user roles.
- **Genre:** Stores book genre information.
- **Book:** Stores book details and references its genre.
- **BorrowRequest:** Tracks patron borrowing requests and their statuses.
- **Space:** Stores study-space information.
- **Booking:** Stores study-space reservations, their time ranges, and statuses.

The `Role` enum distinguishes between `PATRON` and `LIBRARIAN`.

Borrowing and booking workflows use their respective status enums to represent their lifecycle.

### Relational Design

Books reference genres through a `genreId` foreign key. This creates a one-to-many relationship in which one genre can contain multiple books.

The relational model supports:

- Reduced data duplication.
- Referential integrity.
- Consistent updates.
- Efficient relational queries.

### Seed Data

The database seed script is located at:

`api/prisma/seed.ts`

The seed data includes:

- 4 genres.
- 16 books.
- 3 study spaces.

## Getting Started

### Prerequisites

Install:

- Node.js
- npm
- PostgreSQL database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Markle-art/library-management-system.git
cd library-management-system
```

## Backend Setup

### 2. Install backend dependencies

```bash
cd api
npm install
```

### 3. Configure environment variables

Create an `.env` file inside the `api` directory using `.env.example` as a template.

```env
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="your-secure-secret"
FINE_RATE_PER_DAY=50
```

Use your own PostgreSQL connection string and a secure JWT secret. Never commit actual credentials.

### 4. Apply database migrations

```bash
npx prisma migrate dev
```

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Seed the database

```bash
npx prisma db seed
```

The seed configuration is defined in `prisma.config.ts`.

### 7. Start the backend

```bash
npm run start:dev
```

The local API is available at:

`http://localhost:3000`

## Frontend Setup

Open another terminal from the repository root.

### 8. Install frontend dependencies

```bash
cd client
npm install
```

### 9. Configure the frontend environment

Create a `.env` file inside `client` using `.env.example`.

```env
VITE_API_URL=http://localhost:3000
```

The frontend uses this variable to communicate with the backend API.

### 10. Start the frontend

```bash
npm run dev
```

Vite will display the local development URL.

### 11. Build the frontend

```bash
npm run build
```

## API Overview

The backend exposes REST endpoints for authentication, books, genres, borrowing, and study-space bookings.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |

### Books

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Retrieve books |
| GET | `/books/:id` | Retrieve a specific book |
| POST | `/books` | Create a book |
| PATCH | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

Book listings support search, genre filtering, and pagination.

### Genres

| Method | Endpoint | Description |
|---|---|---|
| GET | `/genres` | Retrieve genres |
| GET | `/genres/:id` | Retrieve a specific genre |
| POST | `/genres` | Create a genre |
| PATCH | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre |

Genre write operations are restricted to librarians.

### Borrow Requests

| Method | Endpoint | Description |
|---|---|---|
| POST | `/borrow-requests` | Submit a borrowing request |
| GET | `/borrow-requests` | Retrieve borrowing requests |
| PATCH | `/borrow-requests/:id` | Update borrowing status |

Borrowing request submission requires authentication. Librarian authorization is required for administrative operations.

### Study-Space Bookings

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bookings/spaces` | Retrieve study spaces |
| POST | `/bookings` | Create a booking |
| GET | `/bookings` | Retrieve bookings |
| PATCH | `/bookings/:id/status` | Update booking status |

Booking creation requires authentication, while booking administration is restricted to librarians.

### API Testing

The Postman collection is available at:

`docs/postman_collection.json`

Import it into Postman to test the API endpoints.

## Frontend Routes

The application uses React Router.

| Route | Description |
|---|---|
| `/` | Library catalog |
| `/books/:id` | Individual book details |
| `/login` | User login |
| `/register` | User registration |
| `/reading-list` | Personal reading list |
| `/space-booking` | Study-space booking |
| `/admin` | Librarian dashboard |
| `/admin/books` | Book administration |
| `/admin/borrow-requests` | Borrowing administration |
| `/admin/bookings` | Booking administration |

Administrative pages are protected by authentication and role-based access controls.

## Testing and Validation

Backend tests:

```bash
cd api
npm test
npm run test:e2e
npm run build
```

Frontend production build:

```bash
cd client
npm run build
```

The project includes unit tests for backend services and controllers, as well as end-to-end testing.

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

### Live URLs

| Component | URL |
|---|---|
| Frontend | https://library-management-system-wheat-eta.vercel.app/ |
| Backend | https://library-management-system-2qbl.onrender.com |
| Books API | https://library-management-system-2qbl.onrender.com/books |

Deployment instructions and configuration details are documented in `DEPLOYMENT.md`.

## Screenshots

Application screenshots will be maintained in the project documentation under `docs/screenshots/`.

They should demonstrate the catalog, book details, authentication, reading list, booking workflow, and librarian dashboard.

## License

This project is intended for educational purposes.
