import { useEffect, useState } from 'react';
import { fetchAdminStats } from '../../services/adminService';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminStats();
        setStats(res.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load admin stats.');
      }
    };
    load();
  }, []);

  const cards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: 'fa-users' },
    { label: 'Farmers', value: stats.farmers, icon: 'fa-seedling' },
    { label: 'Traders', value: stats.traders, icon: 'fa-handshake' },
    { label: 'Millers', value: stats.millers, icon: 'fa-industry' },
    { label: 'General Users', value: stats.plainUsers, icon: 'fa-user' },
    { label: 'Produce Listings', value: stats.totalListings, icon: 'fa-store' },
    { label: 'Equipment Listings', value: stats.totalEquipment, icon: 'fa-tractor' },
    { label: 'Total Orders', value: stats.totalOrders, icon: 'fa-receipt' },
  ] : [];

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div className="section-icon"><i className="fas fa-shield-halved"></i></div>
        <div>
          <h2>Admin Overview</h2>
          <p>Full control over users, listings, equipment, orders, and site content.</p>
        </div>
      </div>
      {error && <p className="auth-link">{error}</p>}
      <div className="stats-grid">
        {cards.map((card, idx) => (
          <div key={card.label} className={`card metric-card animate-fadeInUp delay-${(idx % 4) + 1}`}>
            <div className="metric-icon"><i className={`fas ${card.icon}`}></i></div>
            <div className="metric-label"><span>{card.label}</span></div>
            <strong className="metric-value">{card.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdminDashboardPage;
