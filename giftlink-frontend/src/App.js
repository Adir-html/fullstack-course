import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage/LandingPage';
import LoginPage from './components/LoginPage/LoginPage';
import RegisterPage from './components/RegisterPage/RegisterPage';
import MainPage from './components/MainPage/MainPage';
import GiftDetails from './components/GiftDetails/GiftDetails';
import SearchResults from './components/SearchResults/SearchResults';
import './App.css';

function App() {
  const isAuthenticated = () => {
    const token = localStorage.getItem('giftlink_token');
    return token !== null;
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Protected Routes */}
          <Route 
            path="/main" 
            element={isAuthenticated() ? <MainPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/gifts/:id" 
            element={isAuthenticated() ? <GiftDetails /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/search" 
            element={isAuthenticated() ? <SearchResults /> : <Navigate to="/login" />} 
          />
          
          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;