# RLS Form Automation System

A full-stack web application to automate the RLS (Request for Laboratory Service) form process with role-based access control for IQC and Materials Laboratory departments.

## Project Structure

```
rls/
├── API/          # Ruby on Rails backend
└── UI/           # React + Vite frontend
```

## Tech Stack

### Backend
- Ruby 3.1.4
- Rails 7.0.5
- MySQL (mysql2 gem 0.5.6)
- JWT for authentication
- Rack CORS for cross-origin requests

### Frontend
- React 18
- Vite
- Ant Design 5
- React Router DOM
- Axios

## Setup Instructions

### Backend Setup

1. Navigate to the API directory:
```bash
cd API
```

2. Install dependencies:
```bash
bundle install
```

3. Create and setup the database:
```bash
rails db:create
rails db:migrate
rails db:seed
```

4. Start the Rails server:
```bash
rails server
```

The API will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to the UI directory:
```bash
cd UI
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Database Schema

### Users Table
- id (primary key)
- first_name
- last_name
- email (unique)
- password_digest
- department (IQC or Materials Laboratory)
- timestamps

### Parts Table
- id (primary key)
- part_number (unique)
- part_name
- timestamps

### RLS Requests Table
- id (primary key)
- rls_number (unique, auto-generated)
- raised_date
- part_id (foreign key)
- supplier_option, tier_1, tier_2, supplier_details
- specification, quantity, remarks
- Test flags: hardness_test, chemical_test, microstructure, surface_treatment, plastics_rubber, others
- Test options (JSON stored as text)
- Additional IQC options
- IQC submission details
- Laboratory processing section fields
- Multiple user foreign keys (raised_by, request_received_by, etc.)
- timestamps

## Features

### Authentication
- User signup with department selection
- Login with email and password
- JWT-based authentication
- Role-based access control

### IQC Department Features
- Create RLS requests with:
  - Auto-generated RLS number
  - Part number search with autocomplete
  - Dynamic supplier details (Yes/No option)
  - Sample details
  - Multiple test selection with sub-options
  - Additional IQC options
- View and search own requests
- Read-only view of submitted requests

### Materials Laboratory Features
- View incoming requests from IQC
- Process requests in laboratory:
  - Request received details
  - NABL scope and test feasibility
  - Parameters to test (auto-filled from IQC selection)
  - Observation and disposition status
  - Testing and approval workflow
- View completed requests

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - User registration
- `POST /api/v1/auth/login` - User login

### RLS Requests
- `GET /api/v1/rls_requests` - List requests (role-based)
- `POST /api/v1/rls_requests` - Create new request (IQC only)
- `GET /api/v1/rls_requests/:id` - Get request details
- `PATCH /api/v1/rls_requests/:id` - Update request (IQC only)
- `PATCH /api/v1/rls_requests/:id/update_lab_section` - Update lab section (Lab only)
- `GET /api/v1/rls_requests/search?rls_number=RLS-xxx` - Search by RLS number
- `GET /api/v1/rls_requests/my_requests` - Get my requests (IQC only)
- `GET /api/v1/rls_requests/incoming_requests` - Get incoming requests (Lab only)

### Parts
- `GET /api/v1/parts?q=search_term` - Search parts
- `POST /api/v1/parts` - Create new part

### Users
- `GET /api/v1/users` - List all users

## Workflow

1. **IQC User creates request:**
   - Fills out the RLS form with all required details
   - Submits the request
   - System auto-generates RLS number
   - Materials Laboratory team is notified

2. **Materials Laboratory receives request:**
   - Views incoming requests
   - Opens request for processing
   - Fills laboratory processing section
   - Sets disposition status (Accepted/Rejected)
   - Completes testing and approval workflow

3. **Request completion:**
   - Request moves to completed requests
   - Both departments can view completed requests

## Default Users (from seeds)

- IQC User: `iqc@example.com` / `password123`
- Lab User: `lab@example.com` / `password123`

## Environment Variables

### Backend
- `SECRET_KEY_BASE` - Rails secret key (set in production)
- `DATABASE_USERNAME` - MySQL username (production)
- `DATABASE_PASSWORD` - MySQL password (production)
- `DATABASE_HOST` - MySQL host (production)

## Development Notes

- CORS is enabled for development (allows all origins)
- JWT tokens expire after 24 hours
- RLS numbers are auto-generated in format: `RLS-YYYYMMDD-XXXXXX`
- Part numbers are searchable with autocomplete
- Test options are stored as JSON strings in the database

## Future Enhancements

- Email notifications for new requests
- In-app notification system
- File uploads for attachments
- Advanced reporting and analytics
- Export to PDF functionality
- Audit trail for all changes

