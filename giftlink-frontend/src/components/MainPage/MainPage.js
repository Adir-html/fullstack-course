import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MainPage.css';

const MainPage = () => {
    const [gifts, setGifts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentUser, setCurrentUser] = useState(null);

    // Get API URL from environment variables
    const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    const deploymentUrl = process.env.REACT_APP_DEPLOYMENT_URL || window.location.origin;

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('giftlink_token');
        const userData = localStorage.getItem('giftlink_user');
        
        if (token && userData) {
            try {
                setCurrentUser(JSON.parse(userData));
            } catch (err) {
                console.error('Error parsing user data:', err);
            }
        }

        // Fetch gifts
        fetchGifts();
    }, []);

    const fetchGifts = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/api/gifts`);
            const data = await response.json();

            if (response.ok && data.success) {
                setGifts(data.data);
            } else {
                setError(data.message || 'Failed to fetch gifts');
            }
        } catch (error) {
            console.error('Error fetching gifts:', error);
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('giftlink_token');
        localStorage.removeItem('giftlink_user');
        setCurrentUser(null);
        window.location.reload();
    };

    if (loading) {
        return (
            <div className="main-page">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading amazing gifts...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="main-page">
            {/* Navigation Bar */}
            <nav className="main-nav">
                <div className="nav-container">
                    <div className="nav-brand">
                        <Link to="/">🎁 GiftLink</Link>
                    </div>
                    
                    <div className="nav-center">
                        <div className="search-bar">
                            <input 
                                type="text" 
                                placeholder="Search for gifts..." 
                                className="search-input"
                            />
                            <Link to="/search" className="search-btn">
                                🔍
                            </Link>
                        </div>
                    </div>

                    <div className="nav-links">
                        {currentUser ? (
                            <div className="user-menu">
                                <span className="username">Welcome, {currentUser.firstName || currentUser.username}!</span>
                                <Link to="/profile" className="nav-link">Profile</Link>
                                <button onClick={handleLogout} className="nav-link logout-btn">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="auth-links">
                                <Link to="/login" className="nav-link">Login</Link>
                                <Link to="/register" className="nav-link btn-primary">Register</Link>
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="deployment-banner">
                    <small>Deployed at: {deploymentUrl}</small>
                </div>
            </nav>

            {/* Main Content */}
            <main className="main-content">
                <div className="container">
                    {/* Header Section */}
                    <section className="page-header">
                        <h1>Discover Amazing Gifts</h1>
                        <p>Browse our curated collection of gifts for every occasion</p>
                        
                        <div className="quick-filters">
                            <button className="filter-btn active">All Gifts</button>
                            <button className="filter-btn">Electronics</button>
                            <button className="filter-btn">Fashion</button>
                            <button className="filter-btn">Home & Garden</button>
                            <button className="filter-btn">Food & Beverages</button>
                        </div>
                    </section>

                    {/* Error Display */}
                    {error && (
                        <div className="error-container">
                            <div className="alert alert-error">
                                <i className="fas fa-exclamation-circle"></i>
                                {error}
                                <button onClick={fetchGifts} className="retry-btn">
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Gifts Grid */}
                    <section className="gifts-section">
                        <div className="section-header">
                            <h2>All Gifts ({gifts.length})</h2>
                            <div className="view-options">
                                <button className="view-btn active">Grid</button>
                                <button className="view-btn">List</button>
                            </div>
                        </div>

                        <div className="gifts-grid">
                            {gifts.map((gift) => (
                                <div key={gift._id} className="gift-card">
                                    <div className="gift-image-container">
                                        <img 
                                            src={gift.imageUrl || '/placeholder-gift.jpg'} 
                                            alt={gift.name}
                                            className="gift-image"
                                            onError={(e) => {
                                                e.target.src = `https://via.placeholder.com/300x200/667eea/ffffff?text=${encodeURIComponent(gift.name)}`;
                                            }}
                                        />
                                        {gift.discount && (
                                            <div className="discount-badge">
                                                -{gift.discount}%
                                            </div>
                                        )}
                                        <div className="gift-overlay">
                                            <Link to={`/gifts/${gift._id}`} className="btn btn-primary">
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                    
                                    <div className="gift-info">
                                        <div className="gift-category">{gift.category}</div>
                                        <h3 className="gift-name">{gift.name}</h3>
                                        <p className="gift-description">
                                            {gift.description?.substring(0, 100)}...
                                        </p>
                                        
                                        <div className="gift-rating">
                                            <div className="stars">
                                                {'★'.repeat(Math.floor(gift.rating || 4.5))}
                                                {'☆'.repeat(5 - Math.floor(gift.rating || 4.5))}
                                            </div>
                                            <span className="rating-text">
                                                {gift.rating || '4.5'} ({gift.reviewCount || 0} reviews)
                                            </span>
                                        </div>
                                        
                                        <div className="gift-price">
                                            <span className="current-price">${gift.price}</span>
                                            {gift.originalPrice && (
                                                <span className="original-price">${gift.originalPrice}</span>
                                            )}
                                        </div>
                                        
                                        <div className="gift-tags">
                                            {gift.tags?.slice(0, 3).map((tag, index) => (
                                                <span key={index} className="tag">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {gifts.length === 0 && !error && (
                            <div className="empty-state">
                                <div className="empty-icon">🎁</div>
                                <h3>No gifts found</h3>
                                <p>Try adjusting your search criteria or browse our categories</p>
                                <Link to="/search" className="btn btn-primary">
                                    Advanced Search
                                </Link>
                            </div>
                        )}
                    </section>

                    {/* Load More */}
                    {gifts.length > 0 && (
                        <div className="load-more-section">
                            <button className="btn btn-secondary load-more-btn">
                                Load More Gifts
                            </button>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="main-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h4>🎁 GiftLink</h4>
                            <p>Making gift-giving simple and meaningful</p>
                        </div>
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/search">Search</Link></li>
                                <li><Link to="/categories">Categories</Link></li>
                                <li><Link to="/wishlist">Wishlist</Link></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Support</h4>
                            <ul>
                                <li><a href="/help">Help Center</a></li>
                                <li><a href="/contact">Contact</a></li>
                                <li><a href="/about">About</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 GiftLink. All rights reserved. | Deployed at: {deploymentUrl}</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainPage;