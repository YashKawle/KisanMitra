import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import { Outlet } from 'react-router-dom';

const adminNavItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard/admin', label: 'Dashboard' },
  { to: '/dashboard/admin/users', label: 'Manage Users' },
  { to: '/dashboard/admin/listings', label: 'Manage Listings' },
  { to: '/dashboard/admin/equipment', label: 'Manage Equipment' },
  { to: '/dashboard/admin/orders', label: 'Manage Orders' },
  { to: '/dashboard/admin/content', label: 'Site Content' },
];

const AdminDashboardLayout = () => {
  const { user } = useAuth();

  return (
    <DashboardShell
      title="Admin Dashboard"
      subtitle={`Welcome, ${user.name || 'Admin'}!`}
      user={{ name: user.name || 'Admin', role: 'Admin' }}
      navItems={adminNavItems}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default AdminDashboardLayout;
