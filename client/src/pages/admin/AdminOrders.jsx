import { useEffect, useState } from 'react';
import { fetchAllOrdersAdmin } from '../../services/adminService';

const statusColor = { pending: '#d97706', confirmed: '#2563eb', completed: '#2d7a4e', cancelled: '#b91c1c' };

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAllOrdersAdmin();
        setOrders(res.data.orders || []);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Could not load orders.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon"><i className="fas fa-receipt"></i></div>
        <div>
          <h2>All Orders & Transactions</h2>
          <p>Complete visibility into every buy, sell, and rental transaction on the platform.</p>
        </div>
      </div>
      {message && <p className="auth-link">{message}</p>}
      <div className="cards-grid">
        {loading && <p>Loading orders...</p>}
        {!loading && orders.length === 0 && <p>No orders placed yet.</p>}
        {orders.map((order, idx) => (
          <div key={order._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
            <h3>{order.listingTitle}</h3>
            <p style={{ textTransform: 'capitalize' }}><i className="fas fa-tag"></i> {order.type} • {order.listingModel === 'Equipment' ? 'Equipment' : 'Produce'}</p>
            <p><i className="fas fa-user"></i> Buyer: {order.buyer?.name}</p>
            <p><i className="fas fa-store"></i> Seller: {order.seller?.name}</p>
            <p><i className="fas fa-rupee-sign"></i> Amount: ₹{order.amount}</p>
            <p style={{ fontWeight: 600, color: statusColor[order.status] || 'var(--dashboard-muted)' }}>Status: {order.status}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--dashboard-muted)' }}>{new Date(order.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdminOrders;
