import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const TraderProfile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user.name || 'Suresh Verma',
    business: 'Verma Traders',
    location: 'Bhopal, MP',
    gst: '09ABCDE1234F1Z5',
  });

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/trade-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-user-tie" style={{ marginRight: 10 }}></i>My Profile</h3>
          <p>Manage your trader profile and stay ready for sourcing and payments.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-user-tie"></i>
        </div>
        <div>
          <h2>Business Profile</h2>
          <p>Keep your trading business information accurate and up to date.</p>
        </div>
      </div>
      <div className="cards-grid">
        <div className="card profile-card animate-fadeInUp delay-1">
          <h3><i className="fas fa-briefcase" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Trader Information</h3>
          <label>
            <span><i className="fas fa-user"></i>Name</span>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            <span><i className="fas fa-store"></i>Business</span>
            <input value={form.business} onChange={(event) => setForm({ ...form, business: event.target.value })} />
          </label>
          <label>
            <span><i className="fas fa-map-marker-alt"></i>Location</span>
            <input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          </label>
        </div>
        <div className="card profile-card animate-fadeInUp delay-2">
          <h3><i className="fas fa-shield-alt" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Account Settings</h3>
          <div className="profile-stat">
            <i className="fas fa-file-invoice"></i>
            <div>
              <strong>GST</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>{form.gst}</p>
            </div>
          </div>
          <div className="profile-stat">
            <i className="fas fa-globe"></i>
            <div>
              <strong>Preferred Regions</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>Bihar, Punjab, MP</p>
            </div>
          </div>
          <div className="profile-stat">
            <i className="fas fa-star"></i>
            <div>
              <strong>Support Level</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: '#25713d' }}>Priority</p>
            </div>
          </div>
          <div className="button-row">
            <button className="button button--primary" type="button">
              <i className="fas fa-save"></i> Save changes
            </button>
            <Link className="button button--ghost" to="/dashboard/trader">
              <i className="fas fa-arrow-left"></i> Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TraderProfile;
