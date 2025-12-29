# RLS API Backend

Ruby on Rails API backend for RLS (Request for Laboratory Service) form automation system.

## Setup

1. Install dependencies:
```bash
bundle install
```

2. Create and setup database:
```bash
rails db:create
rails db:migrate
rails db:seed
```

3. Start the server:
```bash
rails server
```

The API will be available at `http://localhost:3000`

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

## Authentication

All endpoints except signup and login require an Authorization header:
```
Authorization: Bearer <token>
```

