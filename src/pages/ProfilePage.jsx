import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';
import Navbar from '../components/Navbar';

function ProfilePage() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await userService.getProfile();
      setProfileData(data);
    } catch (err) {
      console.error('Fetch profile error:', err);
      setError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="container" style={{ maxWidth: '800px', margin: '2rem auto' }}>
          <div className="card">
            <h1 className="text-2xl font-bold mb-6">My Profile</h1>

            {error && (
              <div className="alert-error mb-4">
                {error}
              </div>
            )}

            {profileData && (
              <div style={{ 
                display: 'grid', 
                gap: '1rem',
                gridTemplateColumns: 'auto 1fr',
                maxWidth: '500px'
              }}>
                {/* ID */}
                <div style={{ fontWeight: '600', color: '#374151' }}>
                  User ID:
                </div>
                <div style={{ color: '#6b7280', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                  {profileData.id}
                </div>

                {/* Email */}
                <div style={{ fontWeight: '600', color: '#374151' }}>
                  Email:
                </div>
                <div style={{ color: '#111827' }}>
                  {profileData.email}
                </div>

                {/* Role */}
                <div style={{ fontWeight: '600', color: '#374151' }}>
                  Role:
                </div>
                <div>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    backgroundColor: profileData.role === 'admin' ? '#dbeafe' : '#e0e7ff',
                    color: profileData.role === 'admin' ? '#1e40af' : '#4338ca'
                  }}>
                    {profileData.role.toUpperCase()}
                  </span>
                </div>

                {/* Created At */}
                <div style={{ fontWeight: '600', color: '#374151' }}>
                  Member Since:
                </div>
                <div style={{ color: '#6b7280' }}>
                  {new Date(profileData.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            )}

            {/* Info Card */}
            <div style={{
              marginTop: '2rem',
              padding: '1rem',
              backgroundColor: '#eff6ff',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #2563eb'
            }}>
              <p style={{ fontSize: '0.875rem', color: '#1e40af', margin: 0 }}>
                <strong>Welcome back, {user?.email}!</strong>
                <br />
                Your account is active and secured with JWT authentication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfilePage;