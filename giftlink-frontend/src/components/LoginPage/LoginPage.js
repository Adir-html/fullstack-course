import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        login: '', // Can be email or username
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    // Get API URL from environment variables or use default
    const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    // Check for messages from registration or other pages
    useEffect(() => {
        if (location.state?.message) {
            setSuccess(location.state.message);
            if (location.state.email) {
                setFormData(prev => ({ ...prev, login: location.state.email }));
            }
        }

        // Check if user is already logged in
        const token = localStorage.getItem('giftlink_token');
        if (token) {
            // Verify token is still valid by making a test request
            verifyToken(token);
        }
    }, [location.state]);

    const verifyToken = async (token) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                // Token is valid, redirect to dashboard
                navigate('/dashboard');
            } else {
                // Token is invalid, remove it
                localStorage.removeItem('giftlink_token');
                localStorage.removeItem('giftlink_user');
            }
        } catch (error) {
            console.error('Token verification error:', error);
            localStorage.removeItem('giftlink_token');
            localStorage.removeItem('giftlink_user');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (error) setError('');
    };

    const validateForm = () => {
        if (!formData.login.trim()) {
            setError('Email or username is required');
            return false;
        }
        if (!formData.password) {
            setError('Password is required');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // Make fetch request with content-type and authorization headers
            const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    login: formData.login.trim(),
                    password: formData.password
                })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setSuccess('Login successful! Redirecting...');
                
                // Store authentication data
                const storage = rememberMe ? localStorage : sessionStorage;
                storage.setItem('giftlink_token', data.data.token);
                storage.setItem('giftlink_user', JSON.stringify(data.data.user));

                // Set authorization header for future requests
                const token = data.data.token;
                
                // Test the authorization header by making a profile request
                const profileResponse = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (profileResponse.ok) {
                    // Successfully authenticated, redirect to dashboard
                    setTimeout(() => {
                        navigate('/dashboard', { 
                            state: { 
                                welcomeMessage: `Welcome back, ${data.data.user.firstName || data.data.user.username}!`
                            }
                        });
                    }, 1500);
                } else {
                    setError('Authentication verification failed. Please try again.');
                }
            } else {
                // Handle API errors
                setError(data.message || 'Login failed. Please check your credentials.');
            }
        } catch (error) {
            console.error('Login error:', error);
            setError('Network error. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async () => {
        if (!formData.login.trim()) {
            setError('Please enter your email address first');
            return;
        }

        try {
            // In a real application, you would make a request to reset password endpoint
            const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: formData.login.trim()
                })
            });

            if (response.ok) {
                setSuccess('Password reset instructions sent to your email!');
            } else {
                setError('Failed to send password reset email. Please try again.');
            }
        } catch (error) {
            console.error('Forgot password error:', error);
            setError('Network error. Please try again later.');
        }
    };

    const handleDemoLogin = async () => {
        setFormData({
            login: 'demo@giftlink.com',
            password: 'demo123'
        });
        
        // Automatically submit with demo credentials
        setTimeout(() => {
            document.getElementById('login-form').dispatchEvent(
                new Event('submit', { cancelable: true, bubbles: true })
            );
        }, 500);
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <h1>Welcome Back to GiftLink</h1>
                    <p>Sign in to discover and share amazing gifts</p>
                </div>

                <form id="login-form" onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="login">Email or Username</label>
                        <input
                            type="text"
                            id="login"
                            name="login"
                            value={formData.login}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your email or username"
                            disabled={loading}
                            autoComplete="username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your password"
                            disabled={loading}
                            autoComplete="current-password"
                        />
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                disabled={loading}
                            />
                            <span className="checkmark"></span>
                            Remember me
                        </label>
                        <button
                            type="button"
                            className="forgot-password-link"
                            onClick={handleForgotPassword}
                            disabled={loading}
                        >
                            Forgot Password?
                        </button>
                    </div>

                    {error && (
                        <div className="alert alert-error">
                            <i className="fas fa-exclamation-circle"></i>
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="alert alert-success">
                            <i className="fas fa-check-circle"></i>
                            {success}
                        </div>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <i className="fas fa-spinner fa-spin"></i>
                                    Signing In...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-sign-in-alt"></i>
                                    Sign In
                                </>
                            )}
                        </button>
                        
                        <button
                            type="button"
                            className="btn btn-demo"
                            onClick={handleDemoLogin}
                            disabled={loading}
                        >
                            <i className="fas fa-play"></i>
                            Try Demo
                        </button>
                    </div>
                </form>

                <div className="login-divider">
                    <span>or</span>
                </div>

                <div className="social-login">
                    <button className="btn btn-social btn-google" disabled={loading}>
                        <i className="fab fa-google"></i>
                        Continue with Google
                    </button>
                    <button className="btn btn-social btn-facebook" disabled={loading}>
                        <i className="fab fa-facebook-f"></i>
                        Continue with Facebook
                    </button>
                </div>

                <div className="login-footer">
                    <p>
                        Don't have an account? 
                        <Link to="/register" className="register-link">
                            Create one here
                        </Link>
                    </p>
                    <div className="help-links">
                        <Link to="/help" className="help-link">Need Help?</Link>
                        <Link to="/privacy" className="privacy-link">Privacy Policy</Link>
                        <Link to="/terms" className="terms-link">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;