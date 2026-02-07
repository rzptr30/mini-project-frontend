import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

function HomePage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      {isAuthenticated && <Navbar />}
      
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#111827' }}>
            Welcome to Mini Project
          </h1>
          <p className="text-gray-600 mb-6">
            {isAuthenticated 
              ? 'You are logged in! Go to your profile to see your details.'
              : 'A secure authentication system built with React and NestJS'
            }
          </p>
          
          {isAuthenticated ? (
            <div className="flex gap-4 justify-center">
              <button 
                onClick={handleGetStarted}
                className="button" 
                style={{ width: 'auto', padding: '0.5rem 2rem' }}
              >
                Go to Profile
              </button>
            </div>
          ) : (
            <div className="flex gap-4 justify-center">
              <Link to="/login">
                <button className="button" style={{ width: 'auto', padding: '0.5rem 2rem' }}>
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="button" style={{ width: 'auto', padding: '0.5rem 2rem', backgroundColor: '#059669' }}>
                  Register
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default HomePage;