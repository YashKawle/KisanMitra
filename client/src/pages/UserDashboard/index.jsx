import { useEffect, useState } from 'react';
import { fetchMyOrders } from '../../services/orderService';
import { fetchMyListings } from '../../services/listingService';
import { fetchMyEquipment } from '../../services/equipmentService';
import { useAuth } from '../../context/AuthContext';

const UserDashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ bought: 0, rented: 0, sold: 0, listings: 0, equipment: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [ordersRes, listingsRes, equipmentRes] = await Promise.all([
          fetchMyOrders(), fetchMyListings(), fetchMyEquipment(),
        ]);
        const orders = ordersRes.data.orders || [];
        const bought = orders.filter((o) => (o.buyer?._id === user.id || o.buyer === user.id) && o.type === 'buy').length;
        const rented = orders.filter((o) => (o.buyer?._id === user.id || o.buyer === user.id) && o.type === 'rent').length;
        const sold = orders.filter((o) => (o.seller?._id === user.id || o.seller === user.id)).length;
        setStats({
          bought, rented, sold,
          listings: (listingsRes.data.listings || []).length,
          equipment: (equipmentRes.data.equipment || []).length,
        });
      } catch (err) {
        // silent - dashboard still renders with zeros
      }
    };
    load();
  }, [user.id]);

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div className="section-icon">
          <i className="fas fa-chart-pie"></i>
        </div>
        <div>
          <h2>Dashboard Overview</h2>
          <p>Track everything you've bought, rented, or sold on KisanMitra.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="card metric-card animate-fadeInUp delay-1">
          <div className="metric-icon"><i className="fas fa-cart-shopping"></i></div>
          <div className="metric-label"><span>Items Bought</span></div>
          <strong className="metric-value">{stats.bought}</strong>
          <p className="metric-subtitle">Produce purchases</p>
        </div>
        <div className="card metric-card animate-fadeInUp delay-2">
          <div className="metric-icon"><i className="fas fa-tractor"></i></div>
          <div className="metric-label"><span>Equipment Rented</span></div>
          <strong className="metric-value">{stats.rented}</strong>
          <p className="metric-subtitle">Rental transactions</p>
        </div>
        <div className="card metric-card animate-fadeInUp delay-3">
          <div className="metric-icon"><i className="fas fa-hand-holding-dollar"></i></div>
          <div className="metric-label"><span>Items Sold</span></div>
          <strong className="metric-value">{stats.sold}</strong>
          <p className="metric-subtitle">Sales made by you</p>
        </div>
        <div className="card metric-card animate-fadeInUp delay-4">
          <div className="metric-icon"><i className="fas fa-store"></i></div>
          <div className="metric-label"><span>Active Listings</span></div>
          <strong className="metric-value">{stats.listings + stats.equipment}</strong>
          <p className="metric-subtitle">Produce + equipment listed</p>
        </div>
      </div>
    </section>
  );
};

export default UserDashboardPage;
