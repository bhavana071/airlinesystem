import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get user data from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser({
          personalInfo: {
            firstName: userData.firstName || 'John',
            lastName: userData.lastName || 'Doe',
            email: userData.email || 'john.doe@example.com',
            phone: userData.phone || '+1 (555) 123-4567',
            dateOfBirth: userData.dateOfBirth || '1990-01-15',
            nationality: userData.nationality || 'American'
          },
          preferences: userData.preferences || {
            seatPreference: 'window',
            mealPreference: 'vegetarian',
            newsletter: true,
            specialOffers: true
          },
          paymentMethods: userData.paymentMethods || [
            {
              id: 1,
              type: 'credit-card',
              lastFour: '4242',
              expiry: '12/25',
              isDefault: true
            }
          ]
        });
      } catch (error) {
        console.error('Error parsing user data:', error);
        setDefaultUser();
      }
    } else {
      setDefaultUser();
    }
    setLoading(false);
  }, []);

  const setDefaultUser = () => {
    setUser({
      personalInfo: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        dateOfBirth: '1990-01-15',
        nationality: 'American'
      },
      preferences: {
        seatPreference: 'window',
        mealPreference: 'vegetarian',
        newsletter: true,
        specialOffers: true
      },
      paymentMethods: [
        {
          id: 1,
          type: 'credit-card',
          lastFour: '4242',
          expiry: '12/25',
          isDefault: true
        }
      ]
    });
  };

  const handlePersonalInfoChange = (field, value) => {
    setUser(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handlePreferenceChange = (field, value) => {
    setUser(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    // Save to localStorage
    if (user) {
      const userToSave = {
        firstName: user.personalInfo.firstName,
        lastName: user.personalInfo.lastName,
        email: user.personalInfo.email,
        phone: user.personalInfo.phone,
        dateOfBirth: user.personalInfo.dateOfBirth,
        nationality: user.personalInfo.nationality,
        preferences: user.preferences,
        paymentMethods: user.paymentMethods
      };
      localStorage.setItem('currentUser', JSON.stringify(userToSave));
    }
    alert('Profile updated successfully!');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container">
        <div className="error-message">
          <h2>No User Data Found</h2>
          <p>Please log in to view your profile.</p>
          <a href="/login" className="btn btn-primary">Go to Login</a>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="page-header">
          <h1>My Profile</h1>
          <p>Manage your account settings and preferences</p>
        </div>

        <div className="profile-layout">
          <aside className="profile-sidebar">
            <nav className="profile-nav">
              <button 
                className={`nav-item ${activeTab === 'personal' ? 'active' : ''}`}
                onClick={() => setActiveTab('personal')}
              >
                Personal Information
              </button>
              <button 
                className={`nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
                onClick={() => setActiveTab('preferences')}
              >
                Preferences
              </button>
              <button 
                className={`nav-item ${activeTab === 'payment' ? 'active' : ''}`}
                onClick={() => setActiveTab('payment')}
              >
                Payment Methods
              </button>
              <button 
                className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
                onClick={() => setActiveTab('security')}
              >
                Security
              </button>
            </nav>
          </aside>

          <main className="profile-content">
            {activeTab === 'personal' && (
              <div className="profile-section">
                <h2>Personal Information</h2>
                <form className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name</label>
                      <input
                        type="text"
                        value={user.personalInfo.firstName}
                        onChange={(e) => handlePersonalInfoChange('firstName', e.target.value)}
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <label>Last Name</label>
                      <input
                        type="text"
                        value={user.personalInfo.lastName}
                        onChange={(e) => handlePersonalInfoChange('lastName', e.target.value)}
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={user.personalInfo.email}
                        onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        value={user.personalInfo.phone}
                        onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        value={user.personalInfo.dateOfBirth}
                        onChange={(e) => handlePersonalInfoChange('dateOfBirth', e.target.value)}
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <label>Nationality</label>
                      <select
                        value={user.personalInfo.nationality}
                        onChange={(e) => handlePersonalInfoChange('nationality', e.target.value)}
                        className="form-control"
                      >
                        <option value="American">American</option>
                        <option value="Canadian">Canadian</option>
                        <option value="British">British</option>
                        <option value="Australian">Australian</option>
                      </select>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="profile-section">
                <h2>Travel Preferences</h2>
                <form className="preferences-form">
                  <div className="form-group">
                    <label>Seat Preference</label>
                    <select
                      value={user.preferences.seatPreference}
                      onChange={(e) => handlePreferenceChange('seatPreference', e.target.value)}
                      className="form-control"
                    >
                      <option value="window">Window</option>
                      <option value="aisle">Aisle</option>
                      <option value="none">No Preference</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Meal Preference</label>
                    <select
                      value={user.preferences.mealPreference}
                      onChange={(e) => handlePreferenceChange('mealPreference', e.target.value)}
                      className="form-control"
                    >
                      <option value="standard">Standard</option>
                      <option value="vegetarian">Vegetarian</option>
                      <option value="vegan">Vegan</option>
                      <option value="gluten-free">Gluten Free</option>
                      <option value="halal">Halal</option>
                      <option value="kosher">Kosher</option>
                    </select>
                  </div>

                  <div className="preference-checkboxes">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={user.preferences.newsletter}
                        onChange={(e) => handlePreferenceChange('newsletter', e.target.checked)}
                      />
                      Subscribe to newsletter
                    </label>
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={user.preferences.specialOffers}
                        onChange={(e) => handlePreferenceChange('specialOffers', e.target.checked)}
                      />
                      Receive special offers
                    </label>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="profile-section">
                <h2>Payment Methods</h2>
                <div className="payment-methods-list">
                  {user.paymentMethods.map(method => (
                    <div key={method.id} className="payment-method-card">
                      <div className="method-info">
                        <div className="method-type">
                          {method.type === 'credit-card' ? 'Credit Card' : 'Debit Card'}
                        </div>
                        <div className="method-details">
                          **** **** **** {method.lastFour}
                        </div>
                        <div className="method-expiry">
                          Expires {method.expiry}
                        </div>
                      </div>
                      <div className="method-actions">
                        {method.isDefault && (
                          <span className="default-badge">Default</span>
                        )}
                        <button className="btn btn-secondary">Edit</button>
                        <button className="btn btn-danger">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-primary">
                  Add Payment Method
                </button>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="profile-section">
                <h2>Security Settings</h2>
                <div className="security-options">
                  <div className="security-item">
                    <h4>Change Password</h4>
                    <p>Update your password to keep your account secure</p>
                    <button className="btn btn-secondary">
                      Change Password
                    </button>
                  </div>
                  
                  <div className="security-item">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security to your account</p>
                    <button className="btn btn-secondary">
                      Enable 2FA
                    </button>
                  </div>
                  
                  <div className="security-item">
                    <h4>Login Activity</h4>
                    <p>View your recent login history and devices</p>
                    <button className="btn btn-secondary">
                      View Activity
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="profile-actions">
              <button className="btn btn-primary" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;