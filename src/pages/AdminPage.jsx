import React, { useEffect, useState } from 'react';
import userService from '../services/userService';
import Navbar from '../components/Navbar';

function AdminPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const limit = 10;
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [currentPage, searchQuery]);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await userService.getAllUsers(currentPage, limit, searchQuery);
      
      setUsers(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotalUsers(response.pagination.total);
    } catch (err) {
      console.error('Fetch users error:', err);
      
      if (err.response?.status === 403) {
        setError('Access denied. Admin privileges required.');
      } else {
        setError('Failed to load users. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage all registered users</p>
          </div>

          {/* Search Bar */}
          <div className="card mb-6">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                className="input"
                placeholder="Search by email..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                style={{ marginBottom: 0 }}
              />
              <button
                type="submit"
                className="button"
                style={{ width: 'auto', padding: '0.5rem 1.5rem' }}
                disabled={loading}
              >
                Search
              </button>
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="button"
                  style={{ 
                    width: 'auto', 
                    padding: '0.5rem 1.5rem',
                    backgroundColor: '#6b7280'
                  }}
                >
                  Clear
                </button>
              )}
            </form>
          </div>

          {/* Error Message */}
          {error && (
            <div className="alert-error mb-6">
              {error}
            </div>
          )}

          {/* User Stats */}
          {!error && (
            <div className="card mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold">{totalUsers}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Page</p>
                  <p className="text-2xl font-bold">{currentPage} / {totalPages}</p>
                </div>
                {searchQuery && (
                  <div>
                    <p className="text-sm text-gray-600">Search Results</p>
                    <p className="text-2xl font-bold">{users.length}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="card text-center p-6">
              <p className="text-gray-600">Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="card text-center p-6">
              <p className="text-gray-600">
                {searchQuery ? 'No users found matching your search.' : 'No users found.'}
              </p>
            </div>
          ) : (
            <>
              {/* Users Table */}
              <div className="card" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ 
                      backgroundColor: '#f9fafb', 
                      borderBottom: '2px solid #e5e7eb' 
                    }}>
                      <th style={{ 
                        padding: '0.75rem', 
                        textAlign: 'left',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        color: '#374151'
                      }}>
                        #
                      </th>
                      <th style={{ 
                        padding: '0.75rem', 
                        textAlign: 'left',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        color: '#374151'
                      }}>
                        Email
                      </th>
                      <th style={{ 
                        padding: '0.75rem', 
                        textAlign: 'left',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        color: '#374151'
                      }}>
                        Role
                      </th>
                      <th style={{ 
                        padding: '0.75rem', 
                        textAlign: 'left',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        color: '#374151'
                      }}>
                        Created At
                      </th>
                      <th style={{ 
                        padding: '0.75rem', 
                        textAlign: 'left',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        color: '#374151'
                      }}>
                        User ID
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr 
                        key={user._id}
                        style={{ 
                          borderBottom: '1px solid #e5e7eb',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                      >
                        <td style={{ padding: '0.75rem', fontSize: '0.875rem', color: '#6b7280' }}>
                          {(currentPage - 1) * limit + index + 1}
                        </td>
                        <td style={{ padding: '0.75rem', fontSize: '0.875rem', color: '#111827' }}>
                          {user.email}
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            backgroundColor: user.role === 'admin' ? '#dbeafe' : '#e0e7ff',
                            color: user.role === 'admin' ? '#1e40af' : '#4338ca'
                          }}>
                            {user.role.toUpperCase()}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem', fontSize: '0.875rem', color: '#6b7280' }}>
                          {new Date(user.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td style={{ 
                          padding: '0.75rem', 
                          fontSize: '0.75rem', 
                          color: '#9ca3af',
                          fontFamily: 'monospace'
                        }}>
                          {user._id}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-between items-center mt-6">
                  <button
                    onClick={handlePreviousPage}
                    disabled={currentPage === 1}
                    className="button"
                    style={{
                      width: 'auto',
                      padding: '0.5rem 1.5rem',
                      backgroundColor: currentPage === 1 ? '#9ca3af' : '#2563eb'
                    }}
                  >
                    Previous
                  </button>

                  <div className="flex gap-2">
                    <span className="text-sm text-gray-600">
                      Showing {(currentPage - 1) * limit + 1} - {Math.min(currentPage * limit, totalUsers)} of {totalUsers} users
                    </span>
                  </div>

                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="button"
                    style={{
                      width: 'auto',
                      padding: '0.5rem 1.5rem',
                      backgroundColor: currentPage === totalPages ? '#9ca3af' : '#2563eb'
                    }}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default AdminPage;