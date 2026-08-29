import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import { Outlet } from 'react-router-dom';

const farmerNavItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard/farmer', label: 'Dashboard' },
  { to: '/dashboard/farmer/profile', label: 'My Profile' },
  { to: '/dashboard/farmer/crops', label: 'My Listings' },
  { to: '/dashboard/farmer/weather', label: 'Weather Report' },
  { to: '/dashboard/farmer/orders', label: 'Orders' },
  { to: '/dashboard/farmer/support', label: 'Support' },
];

const FarmerDashboardLayout = () => {
  const { user } = useAuth();

  return (
    <DashboardShell
      title="Farmer Dashboard"
      subtitle={`Namaste, ${user.name || 'Farmer'}!`}
      user={{ name: user.name || 'Farmer', role: user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Farmer' }}
      navItems={farmerNavItems}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default FarmerDashboardLayout;

