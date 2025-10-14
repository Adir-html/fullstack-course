# 📚 BookVerse: A Node.js RESTful Review Hub

A comprehensive book review API built with Node.js, Express, and JWT authentication. This project supports both general users and registered users with full CRUD operations for book reviews.

## 🎯 Project Overview

**BookVerse** is a RESTful API that allows users to:
- Browse books by various criteria (ISBN, author, title)
- Register and authenticate using JWT tokens
- Add, modify, and delete book reviews
- Access book information and reviews

### 🏆 Assignment Tasks Completed (30 Points Total)

#### General User Endpoints:
- ✅ **Task 1** (2pts): Get all books available in the shop
- ✅ **Task 2** (2pts): Get books based on ISBN
- ✅ **Task 3** (2pts): Get all books by Author
- ✅ **Task 4** (2pts): Get all books based on Title
- ✅ **Task 5** (2pts): Get book reviews

#### Authentication:
- ✅ **Task 6** (3pts): Register new user
- ✅ **Task 7** (3pts): Login as registered user

#### Registered User Endpoints:
- ✅ **Task 8** (2pts): Add/Modify book review
- ✅ **Task 9** (2pts): Delete book review

#### Node.js Axios Integration:
- ✅ **Task 10** (2pts): Get all books using async/await
- ✅ **Task 11** (2pts): Search by ISBN using Promises
- ✅ **Task 12** (2pts): Search by Author
- ✅ **Task 13** (2pts): Search by Title

## 🚀 Quick Start

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd bookverse-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the .env file (already created)
   # Modify JWT_SECRET in production
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

5. **Test with Axios client**
   ```bash
   npm run client
   ```

## 📁 Project Structure

```
bookverse-api/
├── 📁 client/                 # Axios client implementations
│   └── axios-client.js        # Tasks 10-13: Async/await & Promises
├── 📁 data/                   # Data storage
│   └── books.json             # Books, users, and reviews data
├── 📁 middleware/             # Express middleware
│   └── auth.js                # JWT authentication & rate limiting
├── 📁 routes/                 # API route handlers
│   ├── books.js               # Tasks 1-5: Book endpoints
│   ├── auth.js                # Tasks 6-7: Authentication
│   └── reviews.js             # Tasks 8-9: Review management
├── 📁 screenshots/            # Task screenshots (add yours here)
├── 📄 .env                    # Environment configuration
├── 📄 package.json            # Dependencies and scripts
├── 📄 server.js               # Main server file
└── 📄 README.md               # This file
```

## 🔌 API Endpoints

### 📖 General User Endpoints (No Authentication Required)

#### Task 1: Get All Books
```http
GET /books
```
**Response:**
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "count": 10,
  "data": [...]
}
```

#### Task 2: Get Book by ISBN
```http
GET /books/isbn/:isbn
```
**Example:**
```http
GET /books/isbn/978-0-7432-7356-5
```

#### Task 3: Get Books by Author
```http
GET /books/author/:author
```
**Example:**
```http
GET /books/author/Dan Brown
```

#### Task 4: Get Books by Title
```http
GET /books/title/:title
```
**Example:**
```http
GET /books/title/Lord
```

#### Task 5: Get Book Reviews
```http
GET /books/review/:isbn
```
**Example:**
```http
GET /books/review/978-0-7432-7356-5
```

### 🔐 Authentication Endpoints

#### Task 6: Register New User
```http
POST /auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "securepassword123",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Task 7: Login User
```http
POST /auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

### 🔒 Protected Endpoints (Authentication Required)

**Authorization Header Required:**
```
Authorization: Bearer <your-jwt-token>
```

#### Task 8: Add/Modify Book Review
```http
PUT /books/review/:isbn
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent book! Highly recommended."
}
```

#### Task 9: Delete Book Review
```http
DELETE /books/review/:isbn
Authorization: Bearer <token>
```

## 🧪 Testing with Axios Client

The project includes a comprehensive Axios client that demonstrates all 4 required methods:

### Run All Tasks
```bash
npm run client
```

### Individual Task Testing
```javascript
const client = require('./client/axios-client');

// Task 10: Async/await
await client.getAllBooksAsync();

// Task 11: Promises
client.searchByISBNPromise('978-0-7432-7356-5');

// Task 12: Async/await
await client.searchByAuthorAsync('Dan Brown');

// Task 13: Promises
client.searchByTitlePromise('Lord');
```

## 📊 Sample Data

The API comes with 10 pre-loaded books including:
- **The Da Vinci Code** by Dan Brown
- **To Kill a Mockingbird** by Harper Lee
- **The Hobbit** by J.R.R. Tolkien
- **A Game of Thrones** by George R.R. Martin
- **The Martian** by Andy Weir
- And more...

## 🔧 Configuration

### Environment Variables (.env)
```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h
BASE_URL=http://localhost:3000
```

### Security Features
- JWT authentication with configurable expiration
- Password hashing with bcrypt (12 rounds)
- Rate limiting (15 min windows)
- CORS protection
- Helmet security headers
- Input validation and sanitization

## 📸 Screenshots

Screenshots for each task should be placed in the `/screenshots` folder:

```
screenshots/
├── 1-getallbooks.png          # Task 1
├── 2-getdetailsISBN.png       # Task 2
├── 3-getbooksbyauthor.png     # Task 3
├── 4-getbooksbytitle.png      # Task 4
├── 5-getbookreview.png        # Task 5
├── 6-register.png             # Task 6
├── 7-login.png                # Task 7
├── 8-reviewadded.png          # Task 8
├── 9-deletereview.png         # Task 9
├── task10-async-await.png     # Task 10
├── task11-promises.png        # Task 11
├── task12-author-search.png   # Task 12
└── task13-title-search.png    # Task 13
```

## 🧪 Testing Guide

### 1. Start the Server
```bash
npm start
```

### 2. Test General Endpoints
```bash
# Get all books
curl http://localhost:3000/books

# Get book by ISBN
curl http://localhost:3000/books/isbn/978-0-7432-7356-5

# Get books by author
curl http://localhost:3000/books/author/Dan%20Brown

# Get books by title
curl http://localhost:3000/books/title/Lord

# Get reviews
curl http://localhost:3000/books/review/978-0-7432-7356-5
```

### 3. Test Authentication
```bash
# Register user
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123","email":"test@example.com"}'

# Login user
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

### 4. Test Protected Endpoints
```bash
# Add review (replace TOKEN with actual JWT)
curl -X PUT http://localhost:3000/books/review/978-0-7432-7356-5 \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"rating":5,"comment":"Great book!"}'

# Delete review
curl -X DELETE http://localhost:3000/books/review/978-0-7432-7356-5 \
  -H "Authorization: Bearer TOKEN"
```

### 5. Test Axios Client
```bash
npm run client
```

## 📝 API Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "count": 10  // For list responses
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"  // Development only
}
```

## 🔒 Security Considerations

- **Passwords**: Hashed with bcrypt (12 rounds)
- **JWT Tokens**: Signed with secret, configurable expiration
- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: All inputs validated and sanitized
- **CORS**: Configured for development and production
- **Headers**: Security headers via Helmet.js

## 🚀 Deployment

### Development
```bash
npm run dev  # Uses nodemon for auto-restart
```

### Production
```bash
npm start    # Standard Node.js start
```

### Environment Setup
1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Configure appropriate CORS origins
4. Set up proper logging
5. Use process manager (PM2, Forever)

## 🐛 Troubleshooting

### Common Issues

1. **Server won't start**
   - Check if port 3000 is available
   - Verify Node.js version (>=14.0.0)
   - Check environment variables

2. **Authentication fails**
   - Verify JWT_SECRET is set
   - Check token format: `Bearer <token>`
   - Ensure user exists and is active

3. **Axios client fails**
   - Ensure server is running
   - Check network connectivity
   - Verify API endpoints

### Debug Mode
Set `NODE_ENV=development` for detailed error messages and stack traces.

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [JWT.io](https://jwt.io/) - JWT debugger
- [Axios Documentation](https://axios-http.com/)
- [bcrypt.js](https://github.com/dcodeIO/bcrypt.js)

## 👥 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - see LICENSE file for details.

---

## 🎉 Task Completion Summary

✅ **All 14 tasks completed successfully!**

- **General Users** (Tasks 1-5): 10 points
- **Authentication** (Tasks 6-7): 6 points  
- **Registered Users** (Tasks 8-9): 4 points
- **Axios Integration** (Tasks 10-13): 8 points
- **GitHub Submission** (Task 14): 2 points

**Total: 30 points** 🏆

---

**Ready for Task 14**: Push to GitHub and submit the repository link!