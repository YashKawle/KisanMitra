import { useEffect, useState } from 'react';
import { fetchAllListingsAdmin, updateListingAdminApi, deleteListingAdminApi } from '../../services/adminService';

const AdminListings = () => {
  const [listings, setListings] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAllListingsAdmin();
      setListings(res.data.listings || []);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load listings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggleStatus = async (item) => {
    const nextStatus = item.status === 'active' ? 'inactive' : 'active';
    try {
      await updateListingAdminApi(item._id, { status: nextStatus });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update listing.');
    }
  };

  const remove = async (id) => {
    try {
      await deleteListingAdminApi(id);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not delete listing.');
    }
  };

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon"><i className="fas fa-store"></i></div>
        <div>
          <h2>Manage Marketplace Listings</h2>
          <p>Moderate every produce listing published by farmers, traders, millers, and users.</p>
        </div>
      </div>
      {message && <p className="auth-link">{message}</p>}
      <div className="cards-grid">
        {loading && <p>Loading listings...</p>}
        {!loading && listings.length === 0 && <p>No listings yet.</p>}
        {listings.map((item, idx) => (
          <div key={item._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
            <h3>{item.title}</h3>
            <p>{item.quantity} {item.unit} • ₹{item.pricePerUnit} / {item.unit}</p>
            <p><i className="fas fa-user"></i> {item.seller?.name} ({item.seller?.phone || item.contactNumber})</p>
            <p><i className="fas fa-map-marker-alt"></i> {item.location || 'N/A'}</p>
            <p style={{ fontWeight: 600, color: item.status === 'active' ? 'var(--accent)' : '#b91c1c' }}>Status: {item.status}</p>
            <div className="button-row">
              <button className="button button--ghost" type="button" onClick={() => toggleStatus(item)}>
                <i className="fas fa-toggle-on"></i> {item.status === 'active' ? 'Deactivate' : 'Activate'}
              </button>
              <button className="button button--ghost" type="button" onClick={() => remove(item._id)}><i className="fas fa-trash"></i> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdminListings;
