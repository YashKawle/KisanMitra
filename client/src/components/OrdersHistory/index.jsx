import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchMyOrders, updateOrderStatusApi } from '../../services/orderService';

const statusColor = {
  pending: '#d97706',
  confirmed: '#2563eb',
  completed: '#2d7a4e',
  cancelled: '#b91c1c',
};

const OrdersHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchMyOrders();
      setOrders(res.data.orders || []);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load your transaction history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const changeStatus = async (id, status) => {
    try {
      await updateOrderStatusApi(id, status);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update this order.');
    }
  };

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-receipt"></i>
        </div>
        <div>
          <h2>Transaction History</h2>
          <p>Everything you have bought, sold, or rented through KisanMitra.</p>
        </div>
      </div>

      {message && <p className="auth-link">{message}</p>}
      {loading && <p>Loading transactions...</p>}
      {!loading && orders.length === 0 && <p>No transactions yet. Browse the Marketplace or Equipment page to get started.</p>}

      <div className="cards-grid">
        {orders.map((order, idx) => {
          const isBuyer = order.buyer?._id === user.id || order.buyer === user.id;
          const counterparty = isBuyer ? order.seller : order.buyer;
          return (
            <div key={order._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
              <h3>{order.listingTitle}</h3>
              <p style={{ textTransform: 'capitalize' }}>
                <i className="fas fa-tag"></i> {isBuyer ? `You ${order.type === 'rent' ? 'rented' : 'bought'}` : `You sold / rented out`} • {order.listingModel === 'Equipment' ? 'Equipment' : 'Produce'}
              </p>
              <p><i className="fas fa-user"></i> {isBuyer ? 'Seller' : 'Buyer'}: {counterparty?.name || 'Unknown'} {counterparty?.phone ? `(${counterparty.phone})` : ''}</p>
              <p><i className="fas fa-rupee-sign"></i> Amount: ₹{order.amount} ({order.quantity} unit(s))</p>
              <p style={{ fontWeight: 600, color: statusColor[order.status] || 'var(--dashboard-muted)' }}>
                Status: {order.status}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--dashboard-muted)' }}>
                {new Date(order.createdAt).toLocaleString()}
              </p>
              {!isBuyer && order.status !== 'completed' && order.status !== 'cancelled' && (
                <div className="button-row">
                  {order.status === 'pending' && (
                    <button className="button button--ghost" type="button" onClick={() => changeStatus(order._id, 'confirmed')}>Confirm</button>
                  )}
                  <button className="button button--ghost" type="button" onClick={() => changeStatus(order._id, 'completed')}>Mark completed</button>
                  <button className="button button--ghost" type="button" onClick={() => changeStatus(order._id, 'cancelled')}>Cancel</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OrdersHistory;
