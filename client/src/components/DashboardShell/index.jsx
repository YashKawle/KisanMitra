import { useEffect, useState } from 'react';
import '../../styles/dashboard.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const roleIcons = {
  farmer: 'fa-seedling',
  miller: 'fa-industry',
  trader: 'fa-handshake',
  user: 'fa-user',
  admin: 'fa-shield-halved',
};

const navIcons = {
  'Dashboard': 'fa-chart-pie',
  'My Profile': 'fa-user-circle',
  'My Crops': 'fa-leaf',
  'My Listings': 'fa-store',
  'Weather Report': 'fa-cloud-sun',
  'Orders': 'fa-truck',
  'My Transactions': 'fa-receipt',
  'Support': 'fa-headset',
  'Inventory': 'fa-warehouse',
  'Purchases': 'fa-shopping-cart',
  'Profile': 'fa-id-card',
  'Manage Users': 'fa-users-gear',
  'Manage Listings': 'fa-store',
  'Manage Equipment': 'fa-tractor',
  'Manage Orders': 'fa-receipt',
  'Site Content': 'fa-pen-to-square',
};

const getIcon = (label) => navIcons[label] || 'fa-circle';

const DashboardShell = ({ title, subtitle, user, navItems, children }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const roleTheme = (user?.role || 'farmer').toLowerCase();
  const themeClass = roleTheme.includes('miller') ? 'miller'
    : roleTheme.includes('trader') ? 'trader'
    : roleTheme.includes('admin') ? 'admin'
    : roleTheme.includes('user') ? 'user'
    : 'farmer';
  const iconKey = themeClass;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    const handleToggleSidebar = () => setIsSidebarOpen((prev) => !prev);
    window.addEventListener('kisanmitra:toggle-sidebar', handleToggleSidebar);

    return () => {
      window.removeEventListener('kisanmitra:toggle-sidebar', handleToggleSidebar);
    };
  }, []);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className={`app-shell dashboard-shell ${themeClass}`}>
      <div className={`sidebar-backdrop ${isSidebarOpen ? 'is-visible' : ''}`} onClick={closeSidebar} />
      <aside className={`sidebar ${isSidebarOpen ? 'is-open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-mark">
              <i className={`fas ${roleIcons[iconKey] || 'fa-tractor'}`} />
            </span>
            <span>KisanMitra</span>
          </div>
          <p className="sidebar-subtitle">Smart agri operations</p>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeSidebar}>
              <i className={`fas ${getIcon(item.label)}`} />
              {item.label}
            </NavLink>
          ))}
          <button className="logout-button" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt" />
            Logout
          </button>
        </nav>
      </aside>
      <main className="dashboard-content">
        <header className="page-header">
          <div className="info">
            <p className="eyebrow">{title}</p>
            <h1>{subtitle}</h1>
            <p className="page-description">Stay on top of your day with a calm, focused workspace built for farm operations.</p>
          </div>
          <div className="header-actions">
            <div className="user-chip">
              <img src="/images/account.png" alt="User avatar" />
              <div className="name">
                <strong>{user.name}</strong>
                <span>{user.role}</span>
              </div>
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default DashboardShell;
