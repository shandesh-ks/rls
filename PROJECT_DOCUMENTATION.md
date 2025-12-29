# RLS Form Automation System - Complete Documentation

## 📋 Overview

The RLS (Request for Laboratory Service) Form Automation System is a full-stack web application designed to digitize and automate the manual RLS form process. It provides role-based access control for two departments: **IQC (Incoming Quality Control)** and **Materials Laboratory**.

## 🏗️ Architecture

### Backend (Rails API)
- **Framework**: Ruby on Rails 7.0.5
- **Database**: MySQL (mysql2 gem 0.5.6)
- **Authentication**: JWT (JSON Web Tokens)
- **API Style**: RESTful JSON API

### Frontend (React)
- **Framework**: React 18 with Vite
- **UI Library**: Ant Design 5
- **Routing**: React Router DOM
- **HTTP Client**: Axios

## 📊 Database Schema

### Users Table
Stores user authentication and profile information.

| Column | Type | Description |
|--------|------|-------------|
| id | integer | Primary key |
| first_name | string | User's first name |
| last_name | string | User's last name |
| email | string | Unique email address |
| password_digest | string | Encrypted password (bcrypt) |
| department | string | Either 'IQC' or 'Materials Laboratory' |
| created_at | datetime | Record creation timestamp |
| updated_at | datetime | Record update timestamp |

**Indexes**: email (unique)

### Parts Table
Stores part number and name mappings for autocomplete functionality.

| Column | Type | Description |
|--------|------|-------------|
| id | integer | Primary key |
| part_number | string | Unique part identifier |
| part_name | string | Part description/name |
| created_at | datetime | Record creation timestamp |
| updated_at | datetime | Record update timestamp |

**Indexes**: part_number (unique)

### RLS Requests Table
Main table storing all RLS request data from both IQC and Laboratory sections.

#### Header Section
- `rls_number` (string, unique) - Auto-generated format: RLS-YYYYMMDD-XXXXXX
- `raised_date` (date) - Auto-filled on creation

#### Part Details
- `part_id` (foreign key) - References parts table

#### Supplier Details
- `supplier_option` (boolean) - Yes/No option
- `tier_1` (string) - If supplier_option is Yes
- `tier_2` (string) - If supplier_option is Yes
- `supplier_details` (text) - If supplier_option is No

#### Sample Details
- `specification` (text)
- `quantity` (integer) - 1 to 10
- `remarks` (text, optional)

#### Request for Analysis
- `hardness_test` (boolean)
- `chemical_test` (boolean)
- `microstructure` (boolean)
- `surface_treatment` (boolean)
- `plastics_rubber` (boolean)
- `others` (boolean)
- `hardness_test_options` (text, JSON)
- `chemical_test_options` (text, JSON)
- `microstructure_options` (text, JSON)
- `surface_treatment_options` (text, JSON)
- `plastics_rubber_options` (text, JSON)
- `others_options` (text, JSON)

#### Additional IQC Options
- `statement_of_conformity_required` (boolean)
- `decision_rule` (integer, enum: rule_1, rule_2)
- `sample_retention` (integer, enum: return, scrap)
- `test_report` (integer, enum: by_sap, separate_report)

#### IQC Submission Details
- `raised_by_id` (foreign key) - References users table
- `department` (string) - Default: 'IQC'
- `signature` (string) - Auto-filled with user's full name
- `submitted_at` (datetime) - Auto-generated on submission

#### Laboratory Processing Section
- `request_received_by_id` (foreign key) - References users table
- `request_received_date` (datetime) - Auto-filled
- `nabl_scope_covered` (boolean)
- `test_feasibility` (boolean)
- `parameters_to_test` (text) - Auto-filled from IQC test selections
- `assigned_to` (string) - Auto-filled same as request_received_by
- `remarks_assigned_to` (text)
- `request_verified_by_id` (foreign key) - References users table
- `observation` (text)
- `disposition_status` (integer, enum: pending, accepted, rejected)
- `tested_by_id` (foreign key) - References users table
- `approved_by_id` (foreign key) - References users table
- `reported_in` (integer, enum: sap, report)
- `sample_disposition` (integer, enum: scrap, returned)

## 🔐 Authentication Flow

1. **Sign Up**
   - User provides: first_name, last_name, email, password, department
   - System validates email uniqueness
   - Password is hashed using bcrypt
   - JWT token is generated and returned
   - User is redirected to department-specific dashboard

2. **Login**
   - User provides: email, password
   - System validates credentials
   - JWT token is generated (expires in 24 hours)
   - Token is stored in localStorage
   - User is redirected to department-specific dashboard

3. **Protected Routes**
   - All API endpoints (except signup/login) require JWT token
   - Token is sent in Authorization header: `Bearer <token>`
   - Frontend automatically includes token in requests

## 🔄 Workflow

### IQC Department Workflow

1. **Create Request**
   - User navigates to "Create Request"
   - Fills out form sections:
     - Header (auto-generated RLS number and date)
     - Part Details (searchable dropdown)
     - Supplier Details (conditional fields)
     - Sample Details
     - Request for Analysis (multi-select with sub-options)
     - Additional IQC Options
     - Submission Details (auto-filled)
   - Submits request
   - System generates unique RLS number
   - Materials Laboratory team is notified

2. **My Requests**
   - View all requests created by the user
   - Search by RLS number
   - Click to view read-only details

### Materials Laboratory Workflow

1. **Incoming Requests**
   - View all requests from IQC
   - See notification of new requests
   - Click to view IQC-filled form (read-only)

2. **Laboratory Processing**
   - Open request for processing
   - Fill laboratory-specific fields:
     - Request received details
     - NABL scope and feasibility
     - Parameters to test (auto-filled)
     - Observation and disposition
     - Testing and approval workflow
   - Set disposition status (Accepted/Rejected)
   - Save processing details

3. **Completed Requests**
   - View all completed requests (accepted/rejected)
   - Filter and view details

## 🎨 UI/UX Features

### Dynamic Forms
- **Part Number Search**: Real-time autocomplete with filtering
- **Conditional Fields**: Supplier details change based on Yes/No selection
- **Test Selection**: Multi-select checkboxes with expandable sub-options
- **Auto-fill**: Part name, dates, user details auto-populated

### Role-Based Dashboards
- **IQC Dashboard**: Create Request, My Requests
- **Lab Dashboard**: Incoming Requests, Laboratory Processing, Completed Requests

### Visual Indicators
- Status tags with color coding (Pending: orange, Accepted: green, Rejected: red)
- Icons for different actions and sections
- Responsive card-based layouts

## 🔌 API Endpoints

### Authentication
```
POST /api/v1/auth/signup
POST /api/v1/auth/login
```

### RLS Requests
```
GET    /api/v1/rls_requests              # List (role-based)
POST   /api/v1/rls_requests               # Create (IQC only)
GET    /api/v1/rls_requests/:id           # Show
PATCH  /api/v1/rls_requests/:id           # Update (IQC only)
PATCH  /api/v1/rls_requests/:id/update_lab_section  # Update lab (Lab only)
GET    /api/v1/rls_requests/search?rls_number=xxx  # Search
GET    /api/v1/rls_requests/my_requests    # My requests (IQC only)
GET    /api/v1/rls_requests/incoming_requests  # Incoming (Lab only)
```

### Parts
```
GET  /api/v1/parts?q=search_term  # Search parts
POST /api/v1/parts                 # Create part
```

### Users
```
GET /api/v1/users  # List all users
```

## 🚀 Getting Started

### Prerequisites
- Ruby 3.1.4
- Rails 7.0.5
- MySQL
- Node.js and npm
- Bundler 2.4.19

### Backend Setup
```bash
cd API
bundle install
rails db:create
rails db:migrate
rails db:seed
rails server
```

### Frontend Setup
```bash
cd UI
npm install
npm run dev
```

### Default Credentials
- IQC User: `iqc@example.com` / `password123`
- Lab User: `lab@example.com` / `password123`

## 📝 Best Practices Implemented

1. **Security**
   - Password hashing with bcrypt
   - JWT token-based authentication
   - Role-based access control
   - Input validation on both frontend and backend

2. **Code Organization**
   - RESTful API design
   - Separation of concerns (models, controllers, views)
   - Component-based React architecture
   - Reusable context providers

3. **User Experience**
   - Auto-fill and auto-complete features
   - Real-time form validation
   - Clear error messages
   - Loading states
   - Responsive design

4. **Data Integrity**
   - Database constraints and validations
   - Unique RLS number generation
   - Foreign key relationships
   - Enum types for status fields

## 🔮 Future Enhancements

1. **Notifications**
   - Email notifications for new requests
   - In-app notification system
   - Real-time updates using WebSockets

2. **Reporting**
   - PDF export functionality
   - Advanced search and filtering
   - Analytics dashboard
   - Export to Excel/CSV

3. **Features**
   - File uploads for attachments
   - Digital signature capture
   - Audit trail for all changes
   - Version history
   - Bulk operations

4. **Performance**
   - Caching strategies
   - Database query optimization
   - Pagination improvements
   - Image optimization

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check MySQL is running
   - Verify database credentials in `config/database.yml`
   - Run `rails db:create` if database doesn't exist

2. **CORS Errors**
   - Ensure CORS is configured in `config/application.rb`
   - Check API server is running on port 3000
   - Verify frontend proxy settings in `vite.config.js`

3. **JWT Token Errors**
   - Check token expiration (24 hours)
   - Verify secret_key_base is set
   - Clear localStorage and re-login

4. **Part Search Not Working**
   - Ensure parts are seeded: `rails db:seed`
   - Check API endpoint is accessible
   - Verify network requests in browser console

## 📞 Support

For issues or questions, please refer to the codebase documentation or contact the development team.

