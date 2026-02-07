import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  validateEmail, 
  validatePassword, 
  validateConfirmPassword,
  getPasswordStrength,
  sanitizeInput 
} from '../utils/validation';

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Password strength
  const passwordStrength = getPasswordStrength(formData.password);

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
        // Also revalidate confirm password
        if (formData.confirmPassword && !error) {
          const confirmError = validateConfirmPassword(value, formData.confirmPassword);
          setErrors((prev) => ({
            ...prev,
            confirmPassword: confirmError,
          }));
        }
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(formData.password, value);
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

    const confirmPasswordError = validateConfirmPassword(
      formData.password,
      formData.confirmPassword
    );
    if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

    setErrors(newErrors);
    
    // Mark all as touched
    setTouched({
      email: true,
      password: true,
      confirmPassword: true,
    });
    
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMessage('');

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await register(formData.email.toLowerCase(), formData.password);
      
      setSuccessMessage('Registration successful! Redirecting to login...');
      
      // Clear form
      setFormData({
        email: '',
        password: '',
        confirmPassword: '',
      });
      
      // Redirect ke login setelah 1.5 detik
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      console.error('Registration error:', error);
      
      // Handle different error responses
      if (error.response?.status === 409) {
        setApiError('This email is already registered. Please use a different email or login.');
        setErrors((prev) => ({
          ...prev,
          email: 'Email already exists',
        }));
      } else if (error.response?.status === 400) {
        // Handle validation errors dari backend
        const backendErrors = error.response.data.message;
        if (Array.isArray(backendErrors)) {
          setApiError(backendErrors.join('. '));
        } else {
          setApiError(backendErrors || 'Invalid input. Please check your data.');
        }
      } else if (error.response?.status === 429) {
        setApiError('Too many registration attempts. Please try again later.');
      } else {
        setApiError('Registration failed. Please try again or contact support.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-2">Create Account</h1>
        <p className="text-center text-gray-600 mb-6">Sign up to get started</p>

        {/* Success Message */}
        {successMessage && (
          <div className="alert-success">
            {successMessage}
          </div>
        )}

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
              style={{
                borderColor: touched.email && errors.email ? '#dc2626' : '#d1d5db'
              }}
            />
            {touched.email && errors.email && (
              <p className="text-red-600 text-sm mt-1">⚠ {errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="input"
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              style={{
                borderColor: touched.password && errors.password ? '#dc2626' : '#d1d5db'
              }}
            />
            
            {/* Password Strength Indicator */}
            {formData.password && !errors.password && (
              <div style={{ marginTop: '0.5rem' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.25rem'
                }}>
                  <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                    Password strength:
                  </span>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: '600',
                    color: passwordStrength.color 
                  }}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div style={{ 
                  height: '4px', 
                  backgroundColor: '#e5e7eb',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${(passwordStrength.strength / 7) * 100}%`,
                    backgroundColor: passwordStrength.color,
                    transition: 'all 0.3s ease'
                  }}></div>
                </div>
              </div>
            )}
            
            {touched.password && errors.password && (
              <p className="text-red-600 text-sm mt-1">⚠ {errors.password}</p>
            )}
            
            <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Use 8+ characters with a mix of letters, numbers & symbols
            </p>
          </div>

          {/* Confirm Password Field */}
          <div className="mb-6">
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
              Confirm Password <span style={{ color: '#dc2626' }}>*</span>
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="input"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              style={{
                borderColor: touched.confirmPassword && errors.confirmPassword ? '#dc2626' : '#d1d5db'
              }}
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <p className="text-red-600 text-sm mt-1">⚠ {errors.confirmPassword}</p>
            )}
            {touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword && (
              <p style={{ fontSize: '0.75rem', color: '#059669', marginTop: '0.25rem' }}>
                ✓ Passwords match
              </p>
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
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;