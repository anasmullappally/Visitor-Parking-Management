# Visitor Parking Management System

A robust, full-stack application for managing visitor parking entries and exits with a premium UI, secure authentication, and detailed reporting.

## Features

- **Authentication**: JWT-based secure login with localized token management and central configuration.
- **Visitor CRUD**: Create, Update, View, and Soft Delete visitor records.
- **Data Integrity**: 
  - **Plate Normalization**: Automatically strips spaces, dashes, and special characters (e.g., `MH-02-CD-5678` → `MH02CD5678`) for accurate search and duplicate prevention.
  - **Date Validation**: Strictly enforces that visit dates and entry times must fall on the same calendar day.
  - **UTC Standard**: Normalizes all visit dates to UTC midnight to ensure consistent filtering across different timezones.
- **Automated Alerts**: Email notifications via Nodemailer upon successful logins.
- **Reporting**: Dedicated **Excel** and **PDF** export buttons directly on the dashboard with active filter support.
- **Security**: Rate limiting, Helmet (secure headers), and SQL Injection protection (via Prisma).
- **Dashboard**: 
  - Real-time stats (Total Today / Currently Parked).
  - Debounced search and date-based filtering.
  - Expanded table view including **Visit Date** and status badges.
  - Smart Form: Bi-directional sync between Visit Date and Entry Time to prevent submission errors.
- **Logging**: Structured, level-based logging (Winston) with rotation to local files (`logs/error.log` and `logs/combined.log`).
- **Auto-Cleanup**: Daily cron job at midnight to automatically "exit" stale entries.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism), Vanilla JavaScript
- **Security**: JWT, Bcrypt, Helmet, Express-Rate-Limit
- **Logging**: Winston (Console + Local Files)
- **Export**: ExcelJS, PDFKit

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL installed and running

### 2. Installation
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory and fill in your details (refer to `.env.example`):
```bash
cp .env.example .env
```
*Note: Ensure `DATABASE_URL` and `JWT_SECRET` are properly set.*

### 4. Database Setup
Run migrations to set up the schema and create the unique constraints:
```bash
npx prisma migrate dev
```

### 5. Seed the Data
Populate the database with an admin user and diverse test records:
```bash
npx prisma db seed
```
**Default Admin Credentials:**
- **Email**: `admin@visitor.com`
- **Password**: `Password123`

### 6. Run the Application
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```
Access the UI at: `http://localhost:8000` (Default Port)

## API Documentation (Swagger)

The project includes interactive API documentation powered by Swagger. You can explore and test all endpoints directly from your browser.

- **URL**: `http://localhost:8000/api-docs` (While server is running)

### Key Features of Documentation:
- **Interactive Testing**: Execute requests directly from the UI.
- **Security**: Includes JWT Bearer configuration. Click the **Authorize** button and enter your `token` to test protected routes.
- **Schemas**: Full view of request/response models.

### Endpoints Overview
#### Auth
- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/signup` - Register new user

#### Visitors (Protected)
- `GET /api/visitors` - List all visitors
- `POST /api/visitors` - Register new visitor
- `GET /api/visitors/:id` - Get visitor details
- `PUT /api/visitors/:id` - Update visitor
- `PUT /api/visitors/:id/exit` - Mark exit
- `PUT /api/visitors/:id/cancel` - Cancel entry
- `DELETE /api/visitors/:id` - Soft delete
- `GET /api/visitors/export` - Export data (Excel/PDF)

## Security & Performance
- **Brute Force Protection**: Rate limiting on the login endpoint.
- **Glassmorphism UI**: Uses premium CSS effects while maintaining performance.
- **Debounced Search**: Frontend searching is debounced by 500ms to reduce server load.
- **Soft Deletes**: Records are never physically deleted, maintaining a perfect audit trail.
