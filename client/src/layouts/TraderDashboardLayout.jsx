import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import { Outlet } from 'react-router-dom';

const traderNavItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard/trader', label: 'Dashboard' },
  { to: '/dashboard/trader/profile', label: 'My Profile' },
  { to: '/dashboard/trader/purchases', label: 'My Transactions' },
  { to: '/dashboard/trader/inventory', label: 'My Listings' },
  { to: '/dashboard/trader/support', label: 'Support' },
];

const TraderDashboardLayout = () => {
  const { user } = useAuth();

  return (
    <DashboardShell
      title="Trader Dashboard"
      subtitle={`Welcome, ${user.name || 'Trader'}!`}
      user={{ name: user.name || 'Trader', role: user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Trader' }}
      navItems={traderNavItems}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default TraderDashboardLayout;

