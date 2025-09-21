# Node.js Authentication & CRUD API

A professional Node.js REST API with JWT authentication, user management, and CRUD operations for items. Built with Express.js, MongoDB, and following best practices for security and scalability.

## 🚀 Features

- **JWT Authentication**: Secure login/register with JSON Web Tokens
- **User Management**: Complete user CRUD operations with role-based access
- **Item Management**: Full CRUD operations for items with categories and search
- **Security**: Helmet, CORS, rate limiting, input validation
- **Professional Architecture**: MVC pattern with proper separation of concerns
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Express-validator for input validation
- **Error Handling**: Comprehensive error handling and logging

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nodejs-auth-crud-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/items
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "John Smith",
  "email": "johnsmith@example.com"
}
```

#### Change Password
```http
PUT /api/auth/change-password
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "currentPassword": "SecurePass123",
  "newPassword": "NewSecurePass123"
}
```

### User Management Endpoints (Admin Only)

#### Get All Users
```http
GET /api/users?page=1&limit=10&role=user&isActive=true
Authorization: Bearer <admin_jwt_token>
```

#### Get User by ID
```http
GET /api/users/:id
Authorization: Bearer <admin_jwt_token>
```

#### Update User
```http
PUT /api/users/:id
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "admin",
  "isActive": true
}
```

#### Delete User
```http
DELETE /api/users/:id
Authorization: Bearer <admin_jwt_token>
```

#### Get User Statistics
```http
GET /api/users/stats
Authorization: Bearer <admin_jwt_token>
```

### Item Management Endpoints

#### Get All Items
```http
GET /api/items?page=1&limit=10&category=electronics&inStock=true&minPrice=10&maxPrice=100&sortBy=price&sortOrder=asc
```

#### Get Item by ID
```http
GET /api/items/:id
```

#### Create Item
```http
POST /api/items
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "iPhone 15",
  "description": "Latest iPhone model",
  "price": 999.99,
  "category": "electronics",
  "quantity": 10,
  "tags": ["smartphone", "apple"],
  "images": ["https://example.com/image1.jpg"]
}
```

#### Update Item
```http
PUT /api/items/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "iPhone 15 Pro",
  "price": 1099.99,
  "quantity": 5
}
```

#### Delete Item
```http
DELETE /api/items/:id
Authorization: Bearer <jwt_token>
```

#### Get Items by Category
```http
GET /api/items/category/electronics?page=1&limit=10
```

#### Search Items
```http
GET /api/items/search?q=iphone&page=1&limit=10
```

#### Get User's Items
```http
GET /api/items/user/my-items?page=1&limit=10
Authorization: Bearer <jwt_token>
```

### Health Check
```http
GET /api/health
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

## 📊 Response Format

All API responses follow this format:

### Success Response
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address",
      "value": "invalid-email"
    }
  ]
}
```

## 🛡️ Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: Prevents abuse (100 requests per 15 minutes by default)
- **Input Validation**: Comprehensive validation using express-validator
- **Password Hashing**: bcryptjs with salt rounds
- **JWT Security**: Secure token generation and verification

## 🏗️ Project Structure

```
├── controllers/          # Route controllers
│   ├── authController.js
│   ├── userController.js
│   └── itemController.js
├── middleware/           # Custom middleware
│   ├── auth.js
│   └── validation.js
├── models/              # Database models
│   ├── User.js
│   └── Item.js
├── routes/              # API routes
│   ├── auth.js
│   ├── users.js
│   └── items.js
├── server.js            # Main server file
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 🚀 Deployment

1. **Environment Variables**: Set production environment variables
2. **Database**: Configure production MongoDB connection
3. **Security**: Update JWT secret and other security settings
4. **Process Manager**: Use PM2 or similar for production
5. **Reverse Proxy**: Use Nginx for production deployment

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/nodejs_auth_crud |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRE` | JWT expiration time | 7d |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the repository or contact the development team.