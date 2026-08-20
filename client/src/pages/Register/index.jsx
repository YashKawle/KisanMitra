import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const dashboardMap = {
  farmer: '/dashboard/farmer',
  miller: '/dashboard/miller',
  trader: '/dashboard/trader',
  user: '/dashboard/user',
  admin: '/dashboard/admin',
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, user } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'farmer', phone: '', location: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user.isAuthenticated && user.role) {
      navigate(dashboardMap[user.role] || '/dashboard/user');
    }
  }, [navigate, user.isAuthenticated, user.role]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const registeredUser = await register(form);
    if (registeredUser.isAuthenticated && registeredUser.role) {
      setMessage('');
    } else {
      setMessage(registeredUser.message || 'Registration could not be completed. Please try again.');
    }
  };

  return (
    <div className="page-shell">
      <main className="section" id='registerpage'>
        <div className="container auth-card">
          <h2>Create your account</h2>
          <p>Choose your role to reach the correct KisanMitra dashboard after login.</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Full name" required />
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
            <input type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone number (shown to buyers when you list produce)" />
            <input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="Location (village / city, state)" />
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Password" required />
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option value="farmer">Farmer</option>
              <option value="miller">Miller</option>
              <option value="trader">Trader</option>
              <option value="user">General User (Buyer / Renter)</option>
            </select>
            <button className="button button--primary" type="submit">Register</button>
          </form>
          {message ? <p className="auth-link">{message}</p> : null}
          <p className="auth-link">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
