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

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user.isAuthenticated && user.role) {
      navigate(dashboardMap[user.role] || '/dashboard/user');
    }
  }, [navigate, user.isAuthenticated, user.role]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const authUser = await login({ email: form.email, password: form.password });
    if (!authUser.isAuthenticated || !authUser.role) {
      setMessage(authUser.message || "Invalid credentials.");
      return;
    }
    setMessage('');
  };

  return (
    <div className="page-shell">
      <main className="section" id='loginpage'>
        <div className="container auth-card">
          <h2>Welcome back</h2>
          <p>Please login first to access your dashboard. New users can register below.</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Password" required />
            <button className="button button--primary" type="submit">Login</button>
          </form>
          {message ? <p className="auth-link">{message}</p> : null}
          <p className="auth-link">
            No account yet? <Link to="/register">Register here</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
