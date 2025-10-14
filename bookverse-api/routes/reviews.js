const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { authenticateToken } = require('../middleware/auth');

// Helper functions for data management
const loadData = () => {
  try {
    const data = fs.readFileSync(path.join(__dirname, '../data/books.json'), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading data:', error);
    return { books: {}, reviews: {}, users: {} };
  }
};

const saveData = (data) => {
  try {
    fs.writeFileSync(
      path.join(__dirname, '../data/books.json'), 
      JSON.stringify(data, null, 2)
    );
    return true;
  } catch (error) {
    console.error('Error saving data:', error);
    return false;
  }
};

// Validation middleware for review data
const validateReview = (req, res, next) => {
  const { rating, comment } = req.body;
  
  if (rating === undefined || rating === null) {
    return res.status(400).json({
      success: false,
      message: 'Rating is required'
    });
  }
  
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be an integer between 1 and 5'
    });
  }
  
  if (comment && typeof comment !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Comment must be a string'
    });
  }
  
  if (comment && comment.length > 1000) {
    return res.status(400).json({
      success: false,
      message: 'Comment must be less than 1000 characters'
    });
  }
  
  next();
};

// Task 8: Add/Modify a book review (2 Points)
router.put('/books/review/:isbn', authenticateToken, validateReview, (req, res) => {
  try {
    const { isbn } = req.params;
    const { rating, comment } = req.body;
    const username = req.user.username;
    
    const data = loadData();
    
    // Check if book exists
    if (!data.books[isbn]) {
      return res.status(404).json({
        success: false,
        message: `Book with ISBN ${isbn} not found`
      });
    }
    
    // Initialize reviews structure if it doesn't exist
    if (!data.reviews[isbn]) {
      data.reviews[isbn] = {};
    }
    
    // Check if user already has a review for this book
    const existingReview = data.reviews[isbn][username];
    const isUpdate = !!existingReview;
    
    // Create/Update the review
    data.reviews[isbn][username] = {
      rating: parseInt(rating),
      comment: comment || '',
      date: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
    
    // Save the data
    if (!saveData(data)) {
      return res.status(500).json({
        success: false,
        message: 'Error saving review'
      });
    }
    
    res.json({
      success: true,
      message: isUpdate ? 'Review updated successfully' : 'Review added successfully',
      data: {
        isbn,
        book_title: data.books[isbn].title,
        username,
        review: data.reviews[isbn][username],
        action: isUpdate ? 'updated' : 'created'
      }
    });
    
  } catch (error) {
    console.error('Review add/modify error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing review',
      error: error.message
    });
  }
});

// Task 9: Delete book review added by that particular user (2 Points)
router.delete('/books/review/:isbn', authenticateToken, (req, res) => {
  try {
    const { isbn } = req.params;
    const username = req.user.username;
    
    const data = loadData();
    
    // Check if book exists
    if (!data.books[isbn]) {
      return res.status(404).json({
        success: false,
        message: `Book with ISBN ${isbn} not found`
      });
    }
    
    // Check if reviews exist for this book
    if (!data.reviews[isbn]) {
      return res.status(404).json({
        success: false,
        message: 'No reviews found for this book'
      });
    }
    
    // Check if user has a review for this book
    if (!data.reviews[isbn][username]) {
      return res.status(404).json({
        success: false,
        message: 'You have not reviewed this book'
      });
    }
    
    // Store review data before deletion for response
    const deletedReview = { ...data.reviews[isbn][username] };
    
    // Delete the review
    delete data.reviews[isbn][username];
    
    // If no more reviews for this book, remove the book entry from reviews
    if (Object.keys(data.reviews[isbn]).length === 0) {
      delete data.reviews[isbn];
    }
    
    // Save the data
    if (!saveData(data)) {
      return res.status(500).json({
        success: false,
        message: 'Error deleting review'
      });
    }
    
    res.json({
      success: true,
      message: 'Review deleted successfully',
      data: {
        isbn,
        book_title: data.books[isbn].title,
        username,
        deleted_review: deletedReview,
        deleted_at: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Review deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting review',
      error: error.message
    });
  }
});

// Get user's own reviews (bonus endpoint)
router.get('/my-reviews', authenticateToken, (req, res) => {
  try {
    const username = req.user.username;
    const data = loadData();
    
    const userReviews = [];
    
    // Find all reviews by this user
    Object.entries(data.reviews).forEach(([isbn, reviews]) => {
      if (reviews[username]) {
        userReviews.push({
          isbn,
          book_title: data.books[isbn]?.title || 'Unknown',
          review: reviews[username]
        });
      }
    });
    
    res.json({
      success: true,
      message: 'User reviews retrieved successfully',
      count: userReviews.length,
      data: userReviews
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving user reviews',
      error: error.message
    });
  }
});

module.exports = router;