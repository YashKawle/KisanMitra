import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../components/SectionHeading';
import { fetchEquipment } from '../../services/equipmentService';
import { placeOrder } from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';

const EquipmentRentalPage = () => {
  const { user } = useAuth();
  const [equipment, setEquipment] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = async (params = {}) => {
    setLoading(true);
    try {
      const res = await fetchEquipment(params);
      setEquipment(res.data.equipment || []);
    } catch (err) {
      setMessage('Could not load equipment listings right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    load(search ? { search } : {});
  };

  const rentEquipment = async (item) => {
    if (!user.isAuthenticated) {
      setMessage('Please login to rent equipment and view owner details.');
      return;
    }
    try {
      await placeOrder({ listingModel: 'Equipment', listingId: item._id, type: 'rent', quantity: 1 });
      setMessage(`Booking requested for "${item.name}". Contact ${item.ownerName} on ${item.contactNumber}.`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not book this equipment.');
    }
  };

  return (
    <div className="page-shell">
      <main className="section" id="equipment-rental">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <SectionHeading
            eyebrow="Equipment rental"
            title="Rent machinery when you need it"
          />

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by equipment type or location..."
              style={{ flex: 1, minWidth: 220, padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)' }}
            />
            <button className="button button--primary" type="submit">Search</button>
            {!user.isAuthenticated && (
              <Link to="/register" className="button button--ghost">List your equipment</Link>
            )}
          </form>

          {message && <p className="auth-link">{message}</p>}
          {loading && <p>Loading equipment...</p>}
          {!loading && equipment.length === 0 && <p>No equipment listed right now. Check back soon!</p>}

          <div className="listing-grid">
            {equipment.map((item) => (
              <article key={item._id} className="listing-card" id={item.name.toLowerCase().replace(/\s+/g, '-')}>
                <h3>{item.name}</h3>
                <p>{item.type}</p>
                <p>Rate: ₹{item.ratePerDay}/day</p>
                <p style={{ textTransform: 'capitalize' }}>{item.availability}</p>
                <p><i className="fas fa-map-marker-alt"></i> {item.location || 'Location not specified'}</p>
                <p><i className="fas fa-user"></i> {item.ownerName}</p>
                <p><i className="fas fa-phone"></i> {item.contactNumber}</p>
                <button className="button button--primary" onClick={() => rentEquipment(item)}>Book now</button>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default EquipmentRentalPage;
