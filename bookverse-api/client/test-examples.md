# BookVerse API - Testing Examples

## Sample API Requests for Screenshots

### 1. Get All Books (Task 1)
```http
GET http://localhost:3000/books
```

### 2. Get Book by ISBN (Task 2)
```http
GET http://localhost:3000/books/isbn/978-0-7432-7356-5
```

### 3. Get Books by Author (Task 3)
```http
GET http://localhost:3000/books/author/Dan Brown
```

### 4. Get Books by Title (Task 4)
```http
GET http://localhost:3000/books/title/Lord
```

### 5. Get Book Reviews (Task 5)
```http
GET http://localhost:3000/books/review/978-0-7432-7356-5
```

### 6. Register User (Task 6)
```http
POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe"
}
```

### 7. Login User (Task 7)
```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}
```

### 8. Add Review (Task 8)
```http
PUT http://localhost:3000/books/review/978-0-7432-7356-5
Authorization: Bearer YOUR_JWT_TOKEN_HERE
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent thriller! Dan Brown's best work."
}
```

### 9. Delete Review (Task 9)
```http
DELETE http://localhost:3000/books/review/978-0-7432-7356-5
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

## Axios Client Commands (Tasks 10-13)

```bash
# Run all tasks
npm run client

# Or run individual tasks programmatically
node -e "require('./client/axios-client').tasks.task10()"
node -e "require('./client/axios-client').tasks.task11()"
node -e "require('./client/axios-client').tasks.task12()"
node -e "require('./client/axios-client').tasks.task13()"
```