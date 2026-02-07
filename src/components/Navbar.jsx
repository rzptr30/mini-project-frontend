import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={{ 
      backgroundColor: '#1f2937', 
      color: 'white',
      padding: '1rem 0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <div className="container flex justify-between items-center">
        {/* Logo / Brand */}
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>
            Mini Project
          </h2>
        </Link>

        {/* User Info & Actions */}
        <div className="flex items-center gap-4">
          {user && (
            <>
              <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>
                {user.email}
              </span>
              
              {isAdmin && (
                <Link to="/admin">
                  <button 
                    style={{ 
                      padding: '0.5rem 1rem',
                      backgroundColor: '#059669',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.375rem',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}
                  >
                    Admin Dashboard
                  </button>
                </Link>
              )}

              <Link to="/profile">
                <button 
                  style={{ 
                    padding: '0.5rem 1rem',
                    backgroundColor: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}
                >
                  Profile
                </button>
              </Link>

              <button 
                onClick={handleLogout}
                style={{ 
                  padding: '0.5rem 1rem',
                  backgroundColor: '#dc2626',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;