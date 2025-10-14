# Screenshots Folder

This folder contains screenshots for each task as required by the assignment.

## Required Screenshots:

### General User Tasks:
- `1-getallbooks.png` - Task 1: Get all books (2 pts)
- `2-getdetailsISBN.png` - Task 2: Get book by ISBN (2 pts)  
- `3-getbooksbyauthor.png` - Task 3: Get books by author (2 pts)
- `4-getbooksbytitle.png` - Task 4: Get books by title (2 pts)
- `5-getbookreview.png` - Task 5: Get book reviews (2 pts)

### Authentication Tasks:
- `6-register.png` - Task 6: Register new user (3 pts)
- `7-login.png` - Task 7: Login as registered user (3 pts)

### Registered User Tasks:
- `8-reviewadded.png` - Task 8: Add/modify review (2 pts)
- `9-deletereview.png` - Task 9: Delete review (2 pts)

### Axios Client Tasks:
- `task10-async-await.png` - Task 10: Get all books using async/await (2 pts)
- `task11-promises.png` - Task 11: Search by ISBN using Promises (2 pts)
- `task12-author-search.png` - Task 12: Search by Author (2 pts)
- `task13-title-search.png` - Task 13: Search by Title (2 pts)

## How to Take Screenshots:

1. **Start the server**: `npm start`
2. **Test endpoints** using Postman, Thunder Client, or curl
3. **Run Axios client**: `npm run client`
4. **Capture screenshots** showing successful responses
5. **Save with exact filenames** as listed above

## Testing URLs:

### API Endpoints:
- GET http://localhost:3000/books
- GET http://localhost:3000/books/isbn/978-0-7432-7356-5
- GET http://localhost:3000/books/author/Dan%20Brown
- GET http://localhost:3000/books/title/Lord
- GET http://localhost:3000/books/review/978-0-7432-7356-5
- POST http://localhost:3000/auth/register
- POST http://localhost:3000/auth/login
- PUT http://localhost:3000/books/review/978-0-7432-7356-5 (with auth)
- DELETE http://localhost:3000/books/review/978-0-7432-7356-5 (with auth)

### Axios Client:
- Run: `npm run client` in terminal
- Screenshot the console output showing all 4 tasks