# SIM RS - Hospital Logistics Management System

Hospital Management Information System (HMIS) - Logistics & Inventory Management Module

## Project Overview

This project focuses on the **logistics and inventory management** aspect of a Hospital Information System (SIM RS). It's designed to manage hospital supplies, medical equipment, pharmaceuticals, and other inventory items essential for hospital operations.

## Tech Stack

- **Frontend**: Bootstrap 5, HTML5, CSS3, JavaScript
- **Backend**: Node.js (Express.js)
- **Database**: MySQL
- **Version Control**: GitHub

## Features (Planned)

### Inventory Management
- Stock monitoring and tracking
- Product/item catalog management
- Supplier management
- Purchase order management
- Receiving and warehousing
- Stock adjustments

### Reporting & Analytics
- Stock level reports
- Usage reports
- Expiry tracking
- Low stock alerts
- Inventory valuation

## Project Structure

```
Simrs_project/
├── server/          # Backend server files (Node.js/Express)
├── css/            # Custom CSS styles
├── js/             # Frontend JavaScript files
├── img/            # Images and assets
├── database/       # Database schema and migrations
├── index.html      # Main entry point
└── README.md       # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- Git

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Simrs_project
```

2. Install dependencies
```bash
cd server
npm install
```

3. Set up database
- Create MySQL database
- Import schema from `database/schema.sql`
- Update database credentials in server config

4. Run the application
```bash
npm start
```

## Database Schema

See `database/schema.sql` for the complete database structure.

## Development Guidelines

- Follow Bootstrap 5 conventions for UI components
- Use semantic HTML
- Follow RESTful API principles for backend
- Write clear commit messages

## License

[To be determined]

## Contributors

[To be added]

