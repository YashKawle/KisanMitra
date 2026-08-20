import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const FarmerProfile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user.name || 'Ramesh Kumar',
    location: 'Patna, Bihar',
    phone: '+91 98765 43210',
    crops: '3 active crops',
  });

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/farm-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-user-circle" style={{ marginRight: 10 }}></i>My Profile</h3>
          <p>Keep your profile information up to date for buyers and service providers.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-user-circle"></i>
        </div>
        <div>
          <h2>Profile Information</h2>
          <p>Manage your personal details and account settings in one place.</p>
        </div>
      </div>
      <div className="cards-grid">
        <div className="card profile-card animate-fadeInUp delay-1">
          <h3><i className="fas fa-pen" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Profile Information</h3>
          <label>
            <span><i className="fas fa-user"></i>Name</span>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            <span><i className="fas fa-map-marker-alt"></i>Location</span>
            <input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          </label>
          <label>
            <span><i className="fas fa-phone"></i>Phone</span>
            <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          </label>
        </div>
        <div className="card profile-card animate-fadeInUp delay-2">
          <h3><i className="fas fa-shield-alt" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Account Status</h3>
          <div className="profile-stat">
            <i className="fas fa-check-circle"></i>
            <div>
              <strong>Verification</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: '#25713d' }}>Approved</p>
            </div>
          </div>
          <div className="profile-stat">
            <i className="fas fa-calendar-alt"></i>
            <div>
              <strong>Member Since</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>Jan 2024</p>
            </div>
          </div>
          <div className="profile-stat">
            <i className="fas fa-seedling"></i>
            <div>
              <strong>Current crops</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>{form.crops}</p>
            </div>
          </div>
          <div className="button-row">
            <button className="button button--primary" type="button">
              <i className="fas fa-save"></i> Save changes
            </button>
            <Link className="button button--ghost" to="/dashboard/farmer">
              <i className="fas fa-arrow-left"></i> Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FarmerProfile;

