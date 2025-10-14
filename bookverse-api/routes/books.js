const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { optionalAuth } = require('../middleware/auth');

// Helper function to load books data
const loadBooksData = () => {
  try {
    const data = fs.readFileSync(path.join(__dirname, '../data/books.json'), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading books data:', error);
    return { books: {}, reviews: {}, users: {} };
  }
};

// Task 1: Get the book list available in the shop (2 Points)
router.get('/', (req, res) => {
  try {
    const data = loadBooksData();
    const books = Object.values(data.books);
    
    res.json({
      success: true,
      message: 'Books retrieved successfully',
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving books',
      error: error.message
    });
  }
});

// Task 2: Get the books based on ISBN (2 Points)
router.get('/isbn/:isbn', (req, res) => {
  try {
    const { isbn } = req.params;
    const data = loadBooksData();
    
    const book = data.books[isbn];
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ISBN ${isbn} not found`
      });
    }
    
    res.json({
      success: true,
      message: 'Book retrieved successfully',
      data: book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving book',
      error: error.message
    });
  }
});

// Task 3: Get all books by Author (2 Points)
router.get('/author/:author', (req, res) => {
  try {
    const { author } = req.params;
    const data = loadBooksData();
    
    // Case-insensitive search for author
    const booksByAuthor = Object.values(data.books).filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    );
    
    if (booksByAuthor.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No books found by author: ${author}`
      });
    }
    
    res.json({
      success: true,
      message: `Books by ${author} retrieved successfully`,
      count: booksByAuthor.length,
      data: booksByAuthor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving books by author',
      error: error.message
    });
  }
});

// Task 4: Get all books based on Title (2 Points)
router.get('/title/:title', (req, res) => {
  try {
    const { title } = req.params;
    const data = loadBooksData();
    
    // Case-insensitive search for title
    const booksByTitle = Object.values(data.books).filter(book => 
      book.title.toLowerCase().includes(title.toLowerCase())
    );
    
    if (booksByTitle.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No books found with title containing: ${title}`
      });
    }
    
    res.json({
      success: true,
      message: `Books with title containing "${title}" retrieved successfully`,
      count: booksByTitle.length,
      data: booksByTitle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving books by title',
      error: error.message
    });
  }
});

// Task 5: Get book Review (2 Points)
router.get('/review/:isbn', optionalAuth, (req, res) => {
  try {
    const { isbn } = req.params;
    const data = loadBooksData();
    
    // Check if book exists
    if (!data.books[isbn]) {
      return res.status(404).json({
        success: false,
        message: `Book with ISBN ${isbn} not found`
      });
    }
    
    // Get reviews for this book
    const bookReviews = data.reviews[isbn] || {};
    const reviewsArray = Object.entries(bookReviews).map(([username, review]) => ({
      username,
      rating: review.rating,
      comment: review.comment,
      date: review.date
    }));
    
    // Calculate average rating
    const totalReviews = reviewsArray.length;
    const averageRating = totalReviews > 0 
      ? (reviewsArray.reduce((sum, review) => sum + review.rating, 0) / totalReviews).toFixed(1)
      : 0;
    
    res.json({
      success: true,
      message: 'Reviews retrieved successfully',
      data: {
        isbn,
        book_title: data.books[isbn].title,
        total_reviews: totalReviews,
        average_rating: parseFloat(averageRating),
        reviews: reviewsArray
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving reviews',
      error: error.message
    });
  }
});

module.exports = router;