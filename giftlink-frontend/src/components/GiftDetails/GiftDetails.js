import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './GiftDetails.css';

const GiftDetails = () => {
    const { id } = useParams();
    const [gift, setGift] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentUser, setCurrentUser] = useState(null);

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

        fetchGiftDetails();
    }, [id]);

    const fetchGiftDetails = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/api/gifts/${id}`);
            const data = await response.json();

            if (response.ok && data.success) {
                setGift(data.data);
            } else {
                setError(data.message || 'Gift not found');
            }
        } catch (error) {
            console.error('Error fetching gift details:', error);
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('giftlink_token');
        localStorage.removeItem('giftlink_user');
        setCurrentUser(null);
        window.location.href = '/';
    };

    if (loading) {
        return (
            <div className="gift-details-page">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading gift details...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="gift-details-page">
                <div className="error-container">
                    <h2>Oops! Something went wrong</h2>
                    <p>{error}</p>
                    <Link to="/gifts" className="btn btn-primary">Back to Gifts</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="gift-details-page">
            {/* Navigation Bar */}
            <nav className="main-nav">
                <div className="nav-container">
                    <div className="nav-brand">
                        <Link to="/">🎁 GiftLink</Link>
                    </div>
                    
                    <div className="nav-center">
                        <div className="breadcrumb">
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <Link to="/gifts">Gifts</Link>
                            <span>/</span>
                            <span>{gift?.name}</span>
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

            {/* Gift Details Content */}
            <main className="gift-details-content">
                <div className="container">
                    <div className="gift-details-grid">
                        {/* Gift Image */}
                        <div className="gift-image-section">
                            <div className="main-image">
                                <img 
                                    src={gift?.imageUrl || `https://via.placeholder.com/500x400/667eea/ffffff?text=${encodeURIComponent(gift?.name || 'Gift')}`} 
                                    alt={gift?.name}
                                    onError={(e) => {
                                        e.target.src = `https://via.placeholder.com/500x400/667eea/ffffff?text=${encodeURIComponent(gift?.name || 'Gift')}`;
                                    }}
                                />
                                {gift?.discount && (
                                    <div className="discount-badge">
                                        -{gift.discount}% OFF
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Gift Information */}
                        <div className="gift-info-section">
                            <div className="gift-header">
                                <span className="gift-category">{gift?.category}</span>
                                <h1 className="gift-title">{gift?.name}</h1>
                                
                                <div className="gift-rating">
                                    <div className="stars">
                                        {'★'.repeat(Math.floor(gift?.rating || 4.5))}
                                        {'☆'.repeat(5 - Math.floor(gift?.rating || 4.5))}
                                    </div>
                                    <span className="rating-text">
                                        {gift?.rating || '4.5'} ({gift?.reviewCount || 0} reviews)
                                    </span>
                                </div>
                            </div>

                            <div className="gift-pricing">
                                <div className="price-section">
                                    <span className="current-price">${gift?.price}</span>
                                    {gift?.originalPrice && (
                                        <span className="original-price">${gift?.originalPrice}</span>
                                    )}
                                    {gift?.discount && (
                                        <span className="savings">
                                            Save ${(gift.originalPrice - gift.price).toFixed(2)}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="stock-status">
                                    {gift?.inStock ? (
                                        <span className="in-stock">✅ In Stock ({gift?.stockQuantity || 0} available)</span>
                                    ) : (
                                        <span className="out-of-stock">❌ Out of Stock</span>
                                    )}
                                </div>
                            </div>

                            <div className="gift-description">
                                <h3>Description</h3>
                                <p>{gift?.description}</p>
                            </div>

                            <div className="gift-features">
                                <h3>Features</h3>
                                <ul>
                                    {gift?.features?.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    )) || [
                                        'High quality materials',
                                        'Perfect for gift giving',
                                        'Satisfaction guaranteed'
                                    ]}
                                </ul>
                            </div>

                            <div className="gift-details-info">
                                <div className="detail-row">
                                    <span className="label">Brand:</span>
                                    <span className="value">{gift?.brand || 'GiftLink'}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">Occasions:</span>
                                    <span className="value">
                                        {gift?.occasions?.join(', ') || 'Birthday, Holiday, Special Occasion'}
                                    </span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">Age Groups:</span>
                                    <span className="value">
                                        {gift?.ageGroups?.join(', ') || 'Teen, Adult'}
                                    </span>
                                </div>
                            </div>

                            <div className="gift-tags">
                                <h4>Tags:</h4>
                                <div className="tags-container">
                                    {gift?.tags?.map((tag, index) => (
                                        <span key={index} className="tag">
                                            {tag}
                                        </span>
                                    )) || ['gift', 'popular', 'recommended']}
                                </div>
                            </div>

                            <div className="action-buttons">
                                <button className="btn btn-primary btn-large">
                                    Add to Wishlist
                                </button>
                                <button className="btn btn-secondary btn-large">
                                    Share Gift
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Related Gifts */}
                    <section className="related-gifts">
                        <h2>You Might Also Like</h2>
                        <div className="related-grid">
                            <div className="related-gift-card">
                                <img src="https://via.placeholder.com/200x150/667eea/ffffff?text=Related+Gift+1" alt="Related Gift" />
                                <h4>Similar Gift 1</h4>
                                <p>$49.99</p>
                            </div>
                            <div className="related-gift-card">
                                <img src="https://via.placeholder.com/200x150/667eea/ffffff?text=Related+Gift+2" alt="Related Gift" />
                                <h4>Similar Gift 2</h4>
                                <p>$39.99</p>
                            </div>
                            <div className="related-gift-card">
                                <img src="https://via.placeholder.com/200x150/667eea/ffffff?text=Related+Gift+3" alt="Related Gift" />
                                <h4>Similar Gift 3</h4>
                                <p>$59.99</p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default GiftDetails;