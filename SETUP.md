# Setup Guide - SIM RS Logistics Management System

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MySQL** (v5.7 or higher)
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify installation: `mysql --version`

3. **Git**
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

4. **Code Editor** (Recommended: VS Code)
   - Download from: https://code.visualstudio.com/

## Initial Setup Steps

### 1. Database Setup

1. Open MySQL command line or MySQL Workbench
2. Create a new database:
```sql
CREATE DATABASE simrs_logistics CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Import the schema:
```bash
mysql -u root -p simrs_logistics < database/schema.sql
```

Or using MySQL Workbench:
- Open `database/schema.sql`
- Execute the script in your `simrs_logistics` database

### 2. Backend Server Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
   - Copy the example env file (if available) or create `.env` manually
   - Update database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=simrs_logistics
DB_PORT=3306
PORT=3000
NODE_ENV=development
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### 3. Frontend Setup

The frontend uses Bootstrap 5 via CDN, so no build step is required initially.

1. Open `index.html` in your browser
2. Or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server (install globally first: npm install -g http-server)
http-server -p 8000
```

3. Access the application at: `http://localhost:8000`

## GitHub Repository Setup

### 1. Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Hospital Logistics Management System"
```

### 2. Create GitHub Repository

1. Go to GitHub and create a new repository
2. Name it: `simrs-logistics` or similar
3. **DO NOT** initialize with README, .gitignore, or license (we already have these)

### 3. Connect and Push

```bash
git remote add origin https://github.com/yourusername/simrs-logistics.git
git branch -M main
git push -u origin main
```

## Development Workflow

### Project Structure

```
Simrs_project/
├── server/              # Backend (Node.js/Express)
│   ├── routes/         # API routes (to be created)
│   ├── models/         # Database models (to be created)
│   ├── controllers/    # Business logic (to be created)
│   ├── middleware/     # Custom middleware (to be created)
│   ├── config/         # Configuration files (to be created)
│   ├── server.js       # Main server file
│   └── package.json    # Node dependencies
├── database/           # Database files
│   └── schema.sql      # Database schema
├── pages/              # HTML pages (to be created)
├── css/                # Custom styles
├── js/                 # Frontend JavaScript
├── img/                # Images and assets
├── index.html          # Main dashboard
└── README.md           # Project documentation
```

### Next Steps

1. **Database Connection**
   - Implement MySQL connection in server
   - Create database helper/utility functions

2. **API Development**
   - Create RESTful API endpoints
   - Implement CRUD operations for each module

3. **Frontend Pages**
   - Create individual pages for each module
   - Implement forms and data tables
   - Connect frontend to backend API

4. **Authentication** (Future)
   - User login system
   - Role-based access control

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists

### Port Already in Use
- Change PORT in `.env` file
- Or stop the process using the port

### CORS Issues
- Ensure CORS is enabled in server.js
- Check API base URL in frontend JavaScript files

## Need Help?

Refer to:
- README.md for project overview
- Database schema.sql for data structure
- Bootstrap documentation: https://getbootstrap.com/docs/5.3/

