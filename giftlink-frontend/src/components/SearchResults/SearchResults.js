import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './SearchResults.css';

const SearchResults = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [gifts, setGifts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentUser, setCurrentUser] = useState(null);
    const [filters, setFilters] = useState({
        category: searchParams.get('category') || '',
        priceMin: searchParams.get('priceMin') || '',
        priceMax: searchParams.get('priceMax') || '',
        name: searchParams.get('name') || '',
        sortBy: searchParams.get('sortBy') || 'createdAt',
        sortOrder: searchParams.get('sortOrder') || 'desc'
    });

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

        searchGifts();
    }, [searchParams]);

    const searchGifts = async () => {
        try {
            setLoading(true);
            
            // Build query string
            const queryParams = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value) queryParams.append(key, value);
            });

            const response = await fetch(`${API_BASE_URL}/api/gifts/search?${queryParams}`);
            const data = await response.json();

            if (response.ok && data.success) {
                setGifts(data.data);
            } else {
                setError(data.message || 'Search failed');
            }
        } catch (error) {
            console.error('Error searching gifts:', error);
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        
        // Update URL
        const newSearchParams = new URLSearchParams();
        Object.entries(newFilters).forEach(([k, v]) => {
            if (v) newSearchParams.set(k, v);
        });
        setSearchParams(newSearchParams);
    };

    const clearFilters = () => {
        setFilters({
            category: '',
            priceMin: '',
            priceMax: '',
            name: '',
            sortBy: 'createdAt',
            sortOrder: 'desc'
        });
        setSearchParams({});
    };

    const handleLogout = () => {
        localStorage.removeItem('giftlink_token');
        localStorage.removeItem('giftlink_user');
        setCurrentUser(null);
        window.location.href = '/';
    };

    return (
        <div className="search-results-page">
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
                                value={filters.name}
                                onChange={(e) => handleFilterChange('name', e.target.value)}
                            />
                            <button onClick={searchGifts} className="search-btn">
                                🔍
                            </button>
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
            <main className="search-content">
                <div className="container">
                    <div className="search-layout">
                        {/* Filters Sidebar */}
                        <aside className="filters-sidebar">
                            <div className="filters-header">
                                <h3>Filters</h3>
                                <button onClick={clearFilters} className="clear-filters">
                                    Clear All
                                </button>
                            </div>

                            <div className="filter-group">
                                <label>Category</label>
                                <select 
                                    value={filters.category}
                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                >
                                    <option value="">All Categories</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Fashion & Accessories">Fashion & Accessories</option>
                                    <option value="Home & Kitchen">Home & Kitchen</option>
                                    <option value="Food & Beverages">Food & Beverages</option>
                                    <option value="Beauty & Personal Care">Beauty & Personal Care</option>
                                    <option value="Sports & Outdoors">Sports & Outdoors</option>
                                    <option value="Toys & Games">Toys & Games</option>
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Price Range</label>
                                <div className="price-inputs">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={filters.priceMin}
                                        onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                                    />
                                    <span>to</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={filters.priceMax}
                                        onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="filter-group">
                                <label>Sort By</label>
                                <select 
                                    value={filters.sortBy}
                                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                >
                                    <option value="createdAt">Newest</option>
                                    <option value="price">Price</option>
                                    <option value="rating">Rating</option>
                                    <option value="name">Name</option>
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Order</label>
                                <select 
                                    value={filters.sortOrder}
                                    onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
                                >
                                    <option value="desc">Descending</option>
                                    <option value="asc">Ascending</option>
                                </select>
                            </div>

                            <button onClick={searchGifts} className="apply-filters-btn">
                                Apply Filters
                            </button>
                        </aside>

                        {/* Search Results */}
                        <div className="results-section">
                            <div className="results-header">
                                <h1>Search Results</h1>
                                <div className="results-info">
                                    {loading ? (
                                        <span>Searching...</span>
                                    ) : (
                                        <span>{gifts.length} gifts found</span>
                                    )}
                                </div>
                            </div>

                            {/* Active Filters */}
                            <div className="active-filters">
                                {filters.category && (
                                    <span className="filter-tag">
                                        Category: {filters.category}
                                        <button onClick={() => handleFilterChange('category', '')}>×</button>
                                    </span>
                                )}
                                {filters.priceMin && (
                                    <span className="filter-tag">
                                        Min Price: ${filters.priceMin}
                                        <button onClick={() => handleFilterChange('priceMin', '')}>×</button>
                                    </span>
                                )}
                                {filters.priceMax && (
                                    <span className="filter-tag">
                                        Max Price: ${filters.priceMax}
                                        <button onClick={() => handleFilterChange('priceMax', '')}>×</button>
                                    </span>
                                )}
                                {filters.name && (
                                    <span className="filter-tag">
                                        Search: "{filters.name}"
                                        <button onClick={() => handleFilterChange('name', '')}>×</button>
                                    </span>
                                )}
                            </div>

                            {/* Loading State */}
                            {loading && (
                                <div className="loading-container">
                                    <div className="loading-spinner"></div>
                                    <p>Searching for gifts...</p>
                                </div>
                            )}

                            {/* Error State */}
                            {error && (
                                <div className="error-container">
                                    <div className="alert alert-error">
                                        <i className="fas fa-exclamation-circle"></i>
                                        {error}
                                        <button onClick={searchGifts} className="retry-btn">
                                            Try Again
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Results Grid */}
                            {!loading && !error && (
                                <div className="search-results-grid">
                                    {gifts.map((gift) => (
                                        <div key={gift._id} className="gift-card">
                                            <div className="gift-image-container">
                                                <img 
                                                    src={gift.imageUrl || `https://via.placeholder.com/300x200/667eea/ffffff?text=${encodeURIComponent(gift.name)}`}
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
                                                        {gift.rating || '4.5'} ({gift.reviewCount || 0})
                                                    </span>
                                                </div>
                                                
                                                <div className="gift-price">
                                                    <span className="current-price">${gift.price}</span>
                                                    {gift.originalPrice && (
                                                        <span className="original-price">${gift.originalPrice}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Empty Results */}
                            {!loading && !error && gifts.length === 0 && (
                                <div className="empty-results">
                                    <div className="empty-icon">🔍</div>
                                    <h3>No gifts found</h3>
                                    <p>Try adjusting your search criteria or browse our categories</p>
                                    <button onClick={clearFilters} className="btn btn-primary">
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SearchResults;