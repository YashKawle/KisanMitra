import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import { Outlet } from 'react-router-dom';

const userNavItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard/user', label: 'Dashboard' },
  { to: '/dashboard/user/profile', label: 'My Profile' },
  { to: '/dashboard/user/listings', label: 'My Listings' },
  { to: '/dashboard/user/transactions', label: 'My Transactions' },
  { to: '/dashboard/user/support', label: 'Support' },
];

const UserDashboardLayout = () => {
  const { user } = useAuth();

  return (
    <DashboardShell
      title="User Dashboard"
      subtitle={`Welcome, ${user.name || 'User'}!`}
      user={{ name: user.name || 'User', role: 'User' }}
      navItems={userNavItems}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default UserDashboardLayout;
