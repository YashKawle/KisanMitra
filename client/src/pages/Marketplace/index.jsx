import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../components/SectionHeading';
import { fetchListings } from '../../services/listingService';
import { placeOrder } from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';

const MarketplacePage = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = async (params = {}) => {
    setLoading(true);
    try {
      const res = await fetchListings(params);
      setListings(res.data.listings || []);
    } catch (err) {
      setMessage('Could not load marketplace listings right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    load(search ? { search } : {});
  };

  const buyListing = async (item) => {
    if (!user.isAuthenticated) {
      setMessage('Please login to buy produce and view seller details.');
      return;
    }
    try {
      await placeOrder({ listingModel: 'PaddyListing', listingId: item._id, type: 'buy', quantity: 1 });
      setMessage(`Order placed for "${item.title}". Contact ${item.sellerName} on ${item.contactNumber}.`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not place order.');
    }
  };

  return (
    <div className="page-shell">
      <main className="section" id="marketplace">
        <div className="container">
          <SectionHeading eyebrow="Marketplace" title="Browse live listings from local producers" />

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by crop or location..."
              style={{ flex: 1, minWidth: 220, padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)' }}
            />
            <button className="button button--primary" type="submit">Search</button>
            {!user.isAuthenticated && (
              <Link to="/register" className="button button--ghost">List your produce</Link>
            )}
          </form>

          {message && <p className="auth-link">{message}</p>}
          {loading && <p>Loading listings...</p>}
          {!loading && listings.length === 0 && <p>No active listings right now. Check back soon!</p>}

          <div className="listing-grid">
            {listings.map((item) => (
              <article key={item._id} className="listing-card">
                <h3>{item.title}</h3>
                <p>{item.quantity} {item.unit}</p>
                <p>₹{item.pricePerUnit} / {item.unit}</p>
                <p><i className="fas fa-map-marker-alt"></i> {item.location || 'Location not specified'}</p>
                <p><i className="fas fa-user"></i> {item.sellerName}</p>
                <p><i className="fas fa-phone"></i> {item.contactNumber}</p>
                <button className="button button--primary" onClick={() => buyListing(item)}>Contact / Buy</button>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarketplacePage;
