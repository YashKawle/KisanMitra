import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const UserProfile = () => {
  const { user, updateUserLocally } = useAuth();
  const [form, setForm] = useState({ name: user.name || '', location: user.location || '', phone: user.phone || '', address: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get('/profile');
        const profile = res.data.user;
        setForm({ name: profile.name || '', location: profile.location || '', phone: profile.phone || '', address: profile.address || '' });
      } catch (err) {
        // keep defaults from auth context
      }
    };
    loadProfile();
  }, []);

  const saveProfile = async () => {
    try {
      await api.put('/profile', form);
      updateUserLocally({ name: form.name, phone: form.phone, location: form.location });
      setMessage('Profile updated successfully.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update profile.');
    }
  };

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/farm-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-user-circle" style={{ marginRight: 10 }}></i>My Profile</h3>
          <p>Keep your contact details up to date so sellers and buyers can reach you.</p>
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
          <label>
            <span><i className="fas fa-map"></i>Address</span>
            <input value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
          </label>
        </div>
        <div className="card profile-card animate-fadeInUp delay-2">
          <h3><i className="fas fa-shield-alt" style={{ marginRight: 8, color: 'var(--accent)' }}></i>Account Status</h3>
          <div className="profile-stat">
            <i className="fas fa-envelope"></i>
            <div>
              <strong>Email</strong>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--dashboard-muted)' }}>{user.email}</p>
            </div>
          </div>
          {message && <p className="auth-link">{message}</p>}
          <div className="button-row">
            <button className="button button--primary" type="button" onClick={saveProfile}>
              <i className="fas fa-save"></i> Save changes
            </button>
            <Link className="button button--ghost" to="/dashboard/user">
              <i className="fas fa-arrow-left"></i> Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;
