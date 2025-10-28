import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    // Get deployment URL from environment or use placeholder
    const deploymentUrl = process.env.REACT_APP_DEPLOYMENT_URL || window.location.origin;

    return (
        <div className="landing-page">
            {/* Header */}
            <header className="landing-header">
                <nav className="landing-nav">
                    <div className="nav-brand">
                        <h1>🎁 GiftLink</h1>
                    </div>
                    <div className="nav-links">
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/register" className="nav-link btn-primary">Get Started</Link>
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Find the Perfect Gift for Everyone
                    </h1>
                    <p className="hero-subtitle">
                        Discover amazing gifts with our AI-powered recommendation engine. 
                        Browse thousands of curated products and find exactly what you're looking for.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/gifts" className="btn btn-primary btn-large">
                            Browse Gifts
                        </Link>
                        <Link to="/search" className="btn btn-secondary btn-large">
                            Smart Search
                        </Link>
                    </div>
                    <div className="deployment-url">
                        <small>Deployed at: {deploymentUrl}</small>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="gift-preview">
                        <div className="gift-card">
                            <div className="gift-image">🎧</div>
                            <h3>Wireless Headphones</h3>
                            <p>$299.99</p>
                        </div>
                        <div className="gift-card">
                            <div className="gift-image">☕</div>
                            <h3>Coffee Set</h3>
                            <p>$89.99</p>
                        </div>
                        <div className="gift-card">
                            <div className="gift-image">👕</div>
                            <h3>Silk Scarf</h3>
                            <p>$65.00</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2>Why Choose GiftLink?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🤖</div>
                            <h3>AI-Powered Recommendations</h3>
                            <p>Our smart algorithm analyzes preferences and suggests perfect gifts</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔍</div>
                            <h3>Advanced Search</h3>
                            <p>Filter by category, price, occasion, and more to find exactly what you need</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💝</div>
                            <h3>Curated Collection</h3>
                            <p>Thousands of hand-picked gifts from trusted brands and sellers</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h3>Mobile Friendly</h3>
                            <p>Shop on any device with our responsive design</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <div className="container">
                    <h2>Shop by Category</h2>
                    <div className="categories-grid">
                        <div className="category-card">
                            <div className="category-icon">📱</div>
                            <h3>Electronics</h3>
                            <p>Latest gadgets and tech</p>
                        </div>
                        <div className="category-card">
                            <div className="category-icon">👗</div>
                            <h3>Fashion</h3>
                            <p>Stylish accessories</p>
                        </div>
                        <div className="category-card">
                            <div className="category-icon">🏠</div>
                            <h3>Home & Garden</h3>
                            <p>Beautiful home decor</p>
                        </div>
                        <div className="category-card">
                            <div className="category-icon">🎮</div>
                            <h3>Games & Toys</h3>
                            <p>Fun for all ages</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Find the Perfect Gift?</h2>
                    <p>Join thousands of satisfied customers who found amazing gifts on GiftLink</p>
                    <Link to="/register" className="btn btn-primary btn-large">
                        Start Shopping Now
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h4>GiftLink</h4>
                            <p>Making gift-giving simple and meaningful</p>
                            <div className="deployment-info">
                                <p><strong>Deployment URL:</strong> {deploymentUrl}</p>
                            </div>
                        </div>
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/gifts">Browse Gifts</Link></li>
                                <li><Link to="/search">Search</Link></li>
                                <li><Link to="/categories">Categories</Link></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Account</h4>
                            <ul>
                                <li><Link to="/login">Login</Link></li>
                                <li><Link to="/register">Register</Link></li>
                                <li><Link to="/profile">Profile</Link></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Support</h4>
                            <ul>
                                <li><a href="/help">Help Center</a></li>
                                <li><a href="/contact">Contact Us</a></li>
                                <li><a href="/about">About</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 GiftLink. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;