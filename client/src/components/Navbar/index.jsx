import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle';
import { useAuth } from '../../context/AuthContext';

const baseNavItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about-us' },
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'Equipment', to: '/equipment' },
  { label: 'Contact', to: '/contact' },
];

const dashboardMap = {
  farmer: '/dashboard/farmer',
  miller: '/dashboard/miller',
  trader: '/dashboard/trader',
  user: '/dashboard/user',
  admin: '/dashboard/admin',
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/login');
  };

  const toggleDashboardSidebar = () => {
    window.dispatchEvent(new CustomEvent('kisanmitra:toggle-sidebar'));
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className={`site-header ${isDashboard ? 'site-header--dashboard' : ''}`}>
      <nav className={`navbar container ${isDashboard ? 'navbar--dashboard' : ''}`}>
        {isDashboard ? (
          <>
            <button
              type="button"
              className="nav-toggle nav-toggle--dashboard"
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
              onClick={toggleDashboardSidebar}
            >
              <span />
              <span />
              <span />
            </button>
            <Link to="/" className="navbar__brand navbar__brand--dashboard" onClick={() => setIsMenuOpen(false)}>
              KisanMitra
            </Link>
            <ThemeToggle />
          </>
        ) : (
          <>
            <Link to="/" className="navbar__brand" onClick={() => setIsMenuOpen(false)}>
              KisanMitra
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
            <div className={`nav-menu ${isMenuOpen ? 'is-open' : ''}`}>
              <div className="nav-links">
                {baseNavItems.map((item) => (
                  <Link key={item.to} to={item.to} className="nav-link" onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </Link>
                ))}
                {user.isAuthenticated ? (
                  <>
                    <Link
                      to={dashboardMap[user.role] || '/dashboard/user'}
                      className="nav-link"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button type="button" className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={handleLogout}>
                      Logout
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                )}
                <ThemeToggle />
              </div>
            </div>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
