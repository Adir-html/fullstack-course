/**
 * BookVerse API - Axios Client
 * This script demonstrates all 4 required methods using Axios
 * Tasks 10-13: Node.js program with Async/Await and Promises
 */

const axios = require('axios');

// Base configuration
const BASE_URL = 'http://localhost:3000';
const API_ENDPOINTS = {
  books: `${BASE_URL}/books`,
  bookByISBN: (isbn) => `${BASE_URL}/books/isbn/${isbn}`,
  booksByAuthor: (author) => `${BASE_URL}/books/author/${author}`,
  booksByTitle: (title) => `${BASE_URL}/books/title/${title}`
};

// Configure axios defaults
axios.defaults.timeout = 10000;
axios.defaults.headers.common['Content-Type'] = 'application/json';

/**
 * Task 10: Get all books – Using async callback function (2 Points)
 * Using async/await pattern
 */
async function getAllBooksAsync() {
  console.log('\n📚 Task 10: Getting all books using async/await...');
  
  try {
    const response = await axios.get(API_ENDPOINTS.books);
    
    console.log('✅ Success! Books retrieved:');
    console.log(`📊 Total books found: ${response.data.count}`);
    console.log('📖 Sample books:');
    
    // Display first 3 books for demo
    response.data.data.slice(0, 3).forEach((book, index) => {
      console.log(`   ${index + 1}. "${book.title}" by ${book.author} (${book.genre})`);
    });
    
    return response.data;
    
  } catch (error) {
    console.error('❌ Error fetching books:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText
    });
    throw error;
  }
}

/**
 * Task 11: Search by ISBN – Using Promises (2 Points)
 * Using Promise-based approach
 */
function searchByISBNPromise(isbn = '978-0-7432-7356-5') {
  console.log(`\n🔍 Task 11: Searching book by ISBN ${isbn} using Promises...`);
  
  return axios.get(API_ENDPOINTS.bookByISBN(isbn))
    .then(response => {
      console.log('✅ Success! Book found:');
      const book = response.data.data;
      console.log(`📖 Title: "${book.title}"`);
      console.log(`👤 Author: ${book.author}`);
      console.log(`📅 Published: ${book.publication_date}`);
      console.log(`💰 Price: $${book.price}`);
      console.log(`📦 Stock: ${book.stock} copies`);
      
      return response.data;
    })
    .catch(error => {
      console.error('❌ Error searching by ISBN:', {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText
      });
      
      if (error.response?.status === 404) {
        console.log('📝 Note: Book with this ISBN was not found in the database');
      }
      
      throw error;
    });
}

/**
 * Task 12: Search by Author (2 Points)
 * Using async/await pattern
 */
async function searchByAuthorAsync(author = 'Dan Brown') {
  console.log(`\n👤 Task 12: Searching books by author "${author}" using async/await...`);
  
  try {
    const response = await axios.get(API_ENDPOINTS.booksByAuthor(author));
    
    console.log('✅ Success! Books by author found:');
    console.log(`📊 Total books by ${author}: ${response.data.count}`);
    
    response.data.data.forEach((book, index) => {
      console.log(`   ${index + 1}. "${book.title}" (${book.publication_date}) - $${book.price}`);
    });
    
    return response.data;
    
  } catch (error) {
    console.error('❌ Error searching by author:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText
    });
    
    if (error.response?.status === 404) {
      console.log(`📝 Note: No books found by author "${author}"`);
    }
    
    throw error;
  }
}

/**
 * Task 13: Search by Title (2 Points)
 * Using Promise-based approach with additional error handling
 */
function searchByTitlePromise(title = 'Lord') {
  console.log(`\n📚 Task 13: Searching books by title containing "${title}" using Promises...`);
  
  return axios.get(API_ENDPOINTS.booksByTitle(title))
    .then(response => {
      console.log('✅ Success! Books with matching title found:');
      console.log(`📊 Total matches for "${title}": ${response.data.count}`);
      
      response.data.data.forEach((book, index) => {
        console.log(`   ${index + 1}. "${book.title}" by ${book.author}`);
        console.log(`      📖 Genre: ${book.genre} | 📄 Pages: ${book.pages} | 💰 $${book.price}`);
      });
      
      return response.data;
    })
    .catch(error => {
      console.error('❌ Error searching by title:', {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText
      });
      
      if (error.response?.status === 404) {
        console.log(`📝 Note: No books found with title containing "${title}"`);
      }
      
      throw error;
    });
}

/**
 * Helper function to check if server is running
 */
async function checkServerStatus() {
  console.log('🔄 Checking server status...');
  
  try {
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running and healthy!');
    return true;
  } catch (error) {
    console.log('⚠️  Server health check failed, but continuing with API calls...');
    return false;
  }
}

/**
 * Main execution function - runs all tasks sequentially
 */
async function runAllTasks() {
  console.log('🚀 BookVerse API Client - Starting all tasks...');
  console.log('=' .repeat(60));
  
  try {
    // Check server status first
    await checkServerStatus();
    
    // Task 10: Get all books using async/await
    await getAllBooksAsync();
    
    // Task 11: Search by ISBN using Promises
    await searchByISBNPromise();
    
    // Task 12: Search by Author using async/await
    await searchByAuthorAsync();
    
    // Task 13: Search by Title using Promises  
    await searchByTitlePromise();
    
    console.log('\n' + '=' .repeat(60));
    console.log('🎉 All tasks completed successfully!');
    console.log('📊 Summary:');
    console.log('   ✅ Task 10: Get all books (async/await)');
    console.log('   ✅ Task 11: Search by ISBN (Promises)');
    console.log('   ✅ Task 12: Search by Author (async/await)');
    console.log('   ✅ Task 13: Search by Title (Promises)');
    
  } catch (error) {
    console.log('\n' + '=' .repeat(60));
    console.error('💥 Some tasks failed. Please ensure the server is running on port 3000');
    console.log('🔧 To start the server: npm start');
    process.exit(1);
  }
}

/**
 * Individual task runners (can be called separately)
 */
const tasks = {
  task10: getAllBooksAsync,
  task11: () => searchByISBNPromise(),
  task12: () => searchByAuthorAsync(),
  task13: () => searchByTitlePromise()
};

// Export functions for testing or individual use
module.exports = {
  getAllBooksAsync,
  searchByISBNPromise,
  searchByAuthorAsync,
  searchByTitlePromise,
  runAllTasks,
  tasks
};

// Run all tasks if this file is executed directly
if (require.main === module) {
  runAllTasks();
}