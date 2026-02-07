import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword, sanitizeInput } from '../utils/validation';

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Sanitize input
    const sanitizedValue = sanitizeInput(value);
    
    setFormData((prev) => ({
      ...prev,
      [name]: sanitizedValue,
    }));
    
    // Real-time validation after field is touched
    if (touched[name]) {
      validateField(name, sanitizedValue);
    }
    
    setApiError('');
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
    
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'email':
        error = validateEmail(value);
        break;
      case 'password':
        error = validatePassword(value);
        break;
      default:
        break;
    }
    
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;

    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    
    // Mark all as touched
    setTouched({
      email: true,
      password: true,
    });
    
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await login(formData.email.toLowerCase(), formData.password);
      
      // Redirect ke profile setelah login sukses
      navigate('/profile');
    } catch (error) {
      console.error('Login error:', error);
      
      // Handle different error responses
      if (error.response?.status === 401) {
        setApiError('Invalid email or password. Please check your credentials and try again.');
      } else if (error.response?.status === 429) {
        setApiError('Too many login attempts. Please wait a few minutes and try again.');
      } else if (error.response?.status === 400) {
        const backendErrors = error.response.data.message;
        if (Array.isArray(backendErrors)) {
          setApiError(backendErrors.join('. '));
        } else {
          setApiError(backendErrors || 'Invalid input. Please check your data.');
        }
      } else if (error.code === 'ERR_NETWORK') {
        setApiError('Cannot connect to server. Please check your internet connection.');
      } else {
        setApiError('Login failed. Please try again or contact support.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-2">Welcome Back</h1>
        <p className="text-center text-gray-600 mb-6">Login to your account</p>

        {/* Error Message */}
        {apiError && (
          <div className="alert-error">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email Field */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="input"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              autoComplete="email"
              style={{
                borderColor: touched.email && errors.email ? '#dc2626' : '#d1d5db'
              }}
            />
            {touched.email && errors.email && (
              <p className="text-red-600 text-sm mt-1">⚠ {errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              autoComplete="current-password"
              style={{
                borderColor: touched.password && errors.password ? '#dc2626' : '#d1d5db'
              }}
            />
            {touched.password && errors.password && (
              <p className="text-red-600 text-sm mt-1">⚠ {errors.password}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="button"
            disabled={loading || Object.keys(errors).some(key => errors[key])}
            style={{
              opacity: loading || Object.keys(errors).some(key => errors[key]) ? 0.6 : 1
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center mt-4 text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;