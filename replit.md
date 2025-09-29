# MarketMatch

## Overview

MarketMatch is a comprehensive e-commerce marketplace platform that connects buyers and vendors. The application features a React-based frontend with a robust Express.js backend, supporting user authentication, product management, and role-based access control. The platform accommodates three user types: buyers, vendors, and administrators, each with distinct capabilities and interfaces.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with Vite for development and build tooling
- **Styling**: Tailwind CSS for component styling with custom color palette and animations
- **Routing**: React Router DOM for client-side navigation
- **State Management**: React hooks for local component state
- **Development Server**: Vite dev server running on port 5000 with API proxy configuration

### Backend Architecture
- **Framework**: Express.js server running on port 3001
- **Authentication**: JWT-based authentication with bcryptjs password hashing
- **Authorization**: Role-based middleware supporting buyer, vendor, and admin roles
- **File Uploads**: Multer middleware for handling product image uploads
- **API Design**: RESTful API structure with protected routes
- **Error Handling**: Centralized error handling with detailed error responses

### Database Design
- **Primary Database**: MongoDB with Mongoose ODM for schema management
- **User Schema**: Supports role-based fields with conditional validation for vendors
- **Product Schema**: Comprehensive product model with vendor relationships and image management
- **Category Schema**: Hierarchical category system with parent-child relationships
- **Indexing Strategy**: Optimized indexes for performance on key fields like email, SKU, and slugs

### Authentication & Authorization
- **JWT Tokens**: Secure token-based authentication with configurable expiration
- **Role-Based Access**: Three-tier role system (buyer/vendor/admin) with appropriate permissions
- **Vendor Approval**: Built-in approval workflow for vendor accounts
- **Password Security**: Bcrypt hashing with salt rounds for secure password storage

### File Management
- **Image Uploads**: Local file storage for product images with size and type validation
- **File Filtering**: Image-only uploads with 5MB size limit
- **Unique Naming**: Timestamp-based file naming to prevent conflicts

## External Dependencies

### Database Services
- **MongoDB**: Primary database using either local MongoDB instance or MongoDB Atlas cloud service
- **Connection Management**: Automatic reconnection with exponential backoff and heartbeat monitoring
- **Database Health Monitoring**: Built-in health check scripts and connection status tracking

### Development Tools
- **Nodemon**: Automatic server restart during development
- **Concurrently**: Simultaneous frontend and backend development servers
- **Vite**: Modern frontend build tool with hot module replacement

### Core Libraries
- **Express.js**: Web application framework for Node.js
- **Mongoose**: MongoDB object modeling for Node.js
- **React**: Frontend JavaScript library for building user interfaces
- **React Router DOM**: Declarative routing for React applications
- **Tailwind CSS**: Utility-first CSS framework
- **JWT**: JSON Web Token implementation for secure authentication
- **Bcryptjs**: Password hashing library
- **Multer**: Multipart/form-data handling for file uploads
- **CORS**: Cross-origin resource sharing middleware

### Environment Configuration
- **dotenv**: Environment variable management
- **Development Environment**: Local MongoDB connection with fallback to cloud services
- **Production Ready**: Configurable for cloud deployment with relative API paths