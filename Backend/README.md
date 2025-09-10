# Product Management Backend API

A robust Node.js backend API for product management with user authentication, built with Express.js and MongoDB.

## Features

### Authentication & Authorization
- User registration and login with JWT tokens
- Password hashing with bcrypt
- Protected routes with middleware
- Role-based access control (user/admin)
- Profile management

### Product Management
- Complete CRUD operations for products
- Product categorization and search
- Price filtering and sorting
- Pagination support
- Stock management
- Soft delete functionality

### Security & Validation
- Input validation with express-validator
- SQL injection protection
- Password strength requirements
- CORS configuration
- Error handling middleware

## API Endpoints

### Authentication Routes (`/api/auth`)
```
POST   /register     - Register new user
POST   /login        - Login user
GET    /me           - Get current user (Protected)
PUT    /profile      - Update user profile (Protected)
POST   /logout       - Logout user (Protected)
```

### Product Routes (`/api/products`)
```
GET    /             - Get all products (with filtering)
GET    /:id          - Get single product
POST   /             - Create new product (Protected)
PUT    /:id          - Update product (Protected - Owner only)
DELETE /:id          - Delete product (Protected - Owner only)
GET    /categories/list - Get available categories
```

### Query Parameters for GET /api/products
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `sort` - Sort field (default: -createdAt)
- `category` - Filter by category
- `search` - Text search in name and description
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   
   Update the `.env` file with your configurations:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/product-management
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

3. **MongoDB Setup**
   - Install MongoDB locally or use MongoDB Atlas
   - Update the `MONGODB_URI` in `.env` file
   - The application will create the database and collections automatically

4. **Start the Server**
   
   Development mode:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

5. **Test the API**
   
   Visit: `http://localhost:5000/api/health`

## API Response Format

All API responses follow this consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors (if any)
  ]
}
```

## Authentication

Include the JWT token in the Authorization header for protected routes:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Product Schema

```json
{
  "name": "String (required, max 100 chars)",
  "price": "Number (required, min 0, max 2 decimal places)",
  "description": "String (required, max 500 chars)",
  "category": "String (required, enum values)",
  "stock": "Number (default 0, min 0)",
  "isActive": "Boolean (default true)",
  "createdBy": "ObjectId (User reference)",
  "createdAt": "Date (auto)",
  "updatedAt": "Date (auto)"
}
```

## User Schema

```json
{
  "name": "String (required, max 50 chars)",
  "email": "String (required, unique, valid email)",
  "password": "String (required, min 6 chars, hashed)",
  "role": "String (enum: user/admin, default: user)",
  "isActive": "Boolean (default true)",
  "lastLogin": "Date",
  "createdAt": "Date (auto)",
  "updatedAt": "Date (auto)"
}
```

## Available Categories

- electronics
- clothing
- books
- home
- sports
- toys
- other

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Authorization errors
- Database errors
- Server errors
- Route not found errors

## Security Features

- Password hashing with bcrypt (salt rounds: 12)
- JWT token expiration (30 days)
- Input sanitization and validation
- CORS protection
- Error message standardization
- SQL injection protection via Mongoose

## Development Features

- Hot reloading with nodemon
- Comprehensive logging
- Environment-based configuration
- Graceful shutdown handling
- Database connection management

## Production Considerations

- Update JWT_SECRET to a strong, unique value
- Set NODE_ENV to 'production'
- Configure proper CORS origins
- Set up process managers (PM2)
- Configure proper logging
- Set up monitoring and health checks
- Use HTTPS in production
- Regular security updates

## Testing the API

You can test the API using tools like:
- Postman
- Thunder Client (VS Code extension)
- curl commands
- Frontend applications

### Sample API Calls

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Create Product:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Smartphone",
    "price": 599.99,
    "description": "Latest smartphone with amazing features",
    "category": "electronics",
    "stock": 50
  }'
```

This backend provides a solid foundation for any product management application with robust authentication, comprehensive error handling, and scalable architecture.