// src/components/login/Login.js
import React, { useState, useEffect } from "react"; // Added useEffect import
import "./Login.scss";

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Add useEffect import and fix the hook
  useEffect(() => {
    // Force reset login state when this component loads
    localStorage.setItem('isLoggedIn', 'false');
  }, []);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError(""); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (credentials.email && credentials.password) {
        onLogin(true);
      } else {
        setError("Please fill in all fields");
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = () => {
    setCredentials({
      email: "demo@example.com",
      password: "demo123"
    });
  };

  return (
    <div className="login-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <div className="shape shape4"></div>
      </div>

      <div className="login-card">
        {/* Header Section */}
        <div className="login-header">
          <div className="logo">
            <div className="logo-icon">🚀</div>
            <h1>PortfolioPro</h1>
          </div>
          <h2>Welcome Back!</h2>
          <p>Sign in to access your amazing portfolio</p>
        </div>

        {/* Social Login Buttons */}
        <div className="social-login">
          <button className="social-btn google-btn">
            <span className="social-icon">🔍</span>
            Continue with Google
          </button>
          <button className="social-btn github-btn">
            <span className="social-icon">💻</span>
            Continue with GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="divider">
          <span>Or continue with email</span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <div className="input-container">
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label>Email Address</label>
              <span className="input-icon">📧</span>
            </div>
          </div>
          
          <div className="form-group">
            <div className="input-container">
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label>Password</label>
              <span className="input-icon">🔒</span>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#forgot" className="forgot-password">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className={`login-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>

          {/* Demo Login Button */}
          <button 
            type="button" 
            className="demo-button"
            onClick={handleDemoLogin}
          >
            Try Demo Account
          </button>
        </form>

        {/* Sign Up Link */}
        <div className="signup-link">
          Don't have an account? <a href="#signup">Create one now</a>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="floating-particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{
            '--delay': `${i * 0.5}s`,
            '--duration': `${15 + i * 2}s`,
            '--size': `${Math.random() * 6 + 4}px`
          }}></div>
        ))}
      </div>
    </div>
  );
};

export default Login;