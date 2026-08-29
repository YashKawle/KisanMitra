import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import { Outlet } from 'react-router-dom';

const millerNavItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard/miller', label: 'Dashboard' },
  { to: '/dashboard/miller/profile', label: 'My Profile' },
  { to: '/dashboard/miller/inventory', label: 'My Listings' },
  { to: '/dashboard/miller/orders', label: 'Orders' },
  { to: '/dashboard/miller/support', label: 'Support' },
];

const MillerDashboardLayout = () => {
  const { user } = useAuth();

  return (
    <DashboardShell
      title="Miller Dashboard"
      subtitle={`Welcome, ${user.name || 'Miller'}!`}
      user={{ name: user.name || 'Miller', role: user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Miller' }}
      navItems={millerNavItems}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default MillerDashboardLayout;

