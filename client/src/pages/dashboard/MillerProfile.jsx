import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const MillerProfile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user.name || 'Anil Gupta',
    location: 'Durgapur, West Bengal',
    contact: '+91 98765 11223',
    target: '400 qtl daily',
  });

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/industry-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-user-circle" style={{ marginRight: 10 }}></i>My Profile</h3>
          <p>Keep your mill profile accurate for buyers, suppliers, and operational teams.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-user-circle"></i>
        </div>
        <div>
          <h2>Business Profile</h2>
          <p>Manage your mill's business information and operational settings.</p>
        </div>
      </div>
      <div className="cards-grid">
        <div className="card profile-card animate-fadeInUp delay-1">
          <h3><i className="fas fa-building" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Business Details</h3>
          <label>
            <span><i className="fas fa-user"></i>Name</span>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            <span><i className="fas fa-map-marker-alt"></i>Location</span>
            <input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          </label>
          <label>
            <span><i className="fas fa-phone"></i>Contact</span>
            <input value={form.contact} onChange={(event) => setForm({ ...form, contact: event.target.value })} />
          </label>
        </div>
        <div className="card profile-card animate-fadeInUp delay-2">
          <h3><i className="fas fa-cog" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Operations</h3>
          <div className="profile-stat">
            <i className="fas fa-industry"></i>
            <div>
              <strong>Active Milling Lines</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>3 lines</p>
            </div>
          </div>
          <div className="profile-stat">
            <i className="fas fa-bullseye"></i>
            <div>
              <strong>Production Target</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>{form.target}</p>
            </div>
          </div>
          <div className="profile-stat">
            <i className="fas fa-star"></i>
            <div>
              <strong>Account Status</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: '#25713d' }}>Premium account</p>
            </div>
          </div>
          <div className="button-row">
            <button className="button button--primary" type="button">
              <i className="fas fa-save"></i> Save changes
            </button>
            <Link className="button button--ghost" to="/dashboard/miller">
              <i className="fas fa-arrow-left"></i> Back
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MillerProfile;

