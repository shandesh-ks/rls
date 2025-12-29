# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Ruby 3.1.4 installed
- ✅ Rails 7.0.5 installed
- ✅ MySQL server running
- ✅ Node.js and npm installed
- ✅ Bundler 2.4.19 installed

## Step-by-Step Setup

### 1. Backend Setup (Rails API)

```bash
# Navigate to API directory
cd API

# Install Ruby gems
bundle install

# Create database
rails db:create

# Run migrations
rails db:migrate

# Seed sample data (users and parts)
rails db:seed

# Start the server
rails server
```

The API will run on `http://localhost:3000`

### 2. Frontend Setup (React)

Open a new terminal:

```bash
# Navigate to UI directory
cd UI

# Install npm packages
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 3. Access the Application

1. Open browser: `http://localhost:5173`
2. Sign up with a new account OR use test credentials:
   - **IQC User**: `iqc@example.com` / `password123`
   - **Lab User**: `lab@example.com` / `password123`

## Testing the Workflow

### As IQC User:
1. Login with IQC credentials
2. Click "Create Request"
3. Fill out the form:
   - Search and select a part number
   - Choose supplier option (Yes/No)
   - Enter sample details
   - Select tests and their sub-options
   - Complete additional IQC options
   - Submit
4. View your requests in "My Requests"
5. Search by RLS number

### As Materials Laboratory User:
1. Login with Lab credentials
2. View "Incoming Requests"
3. Click "Process" on a request
4. Fill laboratory processing section:
   - Set NABL scope and feasibility
   - Add observations
   - Set disposition status (Accepted/Rejected)
   - Complete testing and approval workflow
   - Save
5. View completed requests

## Troubleshooting

### Backend Issues

**Database connection error:**
```bash
# Check MySQL is running
mysql.server start

# Verify database exists
rails db:create
```

**Missing gems:**
```bash
bundle install
```

**Migration errors:**
```bash
rails db:drop db:create db:migrate db:seed
```

### Frontend Issues

**Port already in use:**
```bash
# Change port in vite.config.js or kill process on port 5173
lsof -ti:5173 | xargs kill
```

**Module not found:**
```bash
npm install
```

**API connection error:**
- Ensure Rails server is running on port 3000
- Check CORS configuration in `API/config/application.rb`
- Verify proxy settings in `UI/vite.config.js`

## Project Structure

```
rls/
├── API/                    # Rails backend
│   ├── app/
│   │   ├── controllers/    # API controllers
│   │   ├── models/         # Database models
│   │   └── ...
│   ├── config/             # Configuration files
│   ├── db/
│   │   ├── migrate/       # Database migrations
│   │   └── seeds.rb        # Sample data
│   └── Gemfile            # Ruby dependencies
│
└── UI/                     # React frontend
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── contexts/       # React contexts (Auth)
    │   ├── pages/          # Page components
    │   ├── services/       # API service
    │   └── App.jsx         # Main app component
    ├── package.json        # Node dependencies
    └── vite.config.js      # Vite configuration
```

## Next Steps

1. **Customize**: Update part numbers and test options as needed
2. **Configure**: Set up email notifications (currently placeholder)
3. **Deploy**: Follow deployment guides for Rails and React
4. **Enhance**: Add features from the future enhancements list

## Support

Refer to `PROJECT_DOCUMENTATION.md` for detailed documentation.
Refer to `README.md` for project overview.

