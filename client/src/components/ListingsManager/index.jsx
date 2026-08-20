import { useEffect, useState } from 'react';
import {
  fetchMyListings, createListingApi, updateListingApi, deleteListingApi,
} from '../../services/listingService';
import {
  fetchMyEquipment, createEquipmentApi, updateEquipmentApi, deleteEquipmentApi,
} from '../../services/equipmentService';

const emptyListing = { title: '', cropType: 'Paddy', quantity: '', unit: 'quintal', pricePerUnit: '', location: '', contactNumber: '', description: '' };
const emptyEquipment = { name: '', type: 'Tractor', ratePerDay: '', location: '', contactNumber: '', description: '', availability: 'available' };

const ListingsManager = () => {
  const [tab, setTab] = useState('produce');

  const [listings, setListings] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [listingForm, setListingForm] = useState(emptyListing);
  const [equipmentForm, setEquipmentForm] = useState(emptyEquipment);
  const [editingListingId, setEditingListingId] = useState(null);
  const [editingEquipmentId, setEditingEquipmentId] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [listingRes, equipmentRes] = await Promise.all([fetchMyListings(), fetchMyEquipment()]);
      setListings(listingRes.data.listings || []);
      setEquipment(equipmentRes.data.equipment || []);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load your listings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const submitListing = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...listingForm, quantity: Number(listingForm.quantity), pricePerUnit: Number(listingForm.pricePerUnit) };
      if (editingListingId) {
        await updateListingApi(editingListingId, payload);
        setMessage('Listing updated successfully.');
      } else {
        await createListingApi(payload);
        setMessage('Produce listed! It is now visible on the Marketplace to every user.');
      }
      setListingForm(emptyListing);
      setEditingListingId(null);
      loadAll();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save listing.');
    }
  };

  const editListing = (item) => {
    setEditingListingId(item._id);
    setListingForm({
      title: item.title, cropType: item.cropType, quantity: item.quantity, unit: item.unit,
      pricePerUnit: item.pricePerUnit, location: item.location, contactNumber: item.contactNumber, description: item.description,
    });
    setTab('produce');
  };

  const removeListing = async (id) => {
    try {
      await deleteListingApi(id);
      loadAll();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not delete listing.');
    }
  };

  const submitEquipment = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...equipmentForm, ratePerDay: Number(equipmentForm.ratePerDay) };
      if (editingEquipmentId) {
        await updateEquipmentApi(editingEquipmentId, payload);
        setMessage('Equipment listing updated successfully.');
      } else {
        await createEquipmentApi(payload);
        setMessage('Equipment listed! It is now visible on the Equipment Rental page to every user.');
      }
      setEquipmentForm(emptyEquipment);
      setEditingEquipmentId(null);
      loadAll();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save equipment listing.');
    }
  };

  const editEquipment = (item) => {
    setEditingEquipmentId(item._id);
    setEquipmentForm({
      name: item.name, type: item.type, ratePerDay: item.ratePerDay, location: item.location,
      contactNumber: item.contactNumber, description: item.description, availability: item.availability,
    });
    setTab('equipment');
  };

  const removeEquipment = async (id) => {
    try {
      await deleteEquipmentApi(id);
      loadAll();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not delete equipment listing.');
    }
  };

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-store"></i>
        </div>
        <div>
          <h2>My Listings</h2>
          <p>List produce or equipment here — it becomes visible to every visitor on the Marketplace / Equipment Rental pages with your contact number.</p>
        </div>
      </div>

      <div className="tab-row" style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        <button type="button" className={`button ${tab === 'produce' ? 'button--primary' : 'button--ghost'}`} onClick={() => setTab('produce')}>
          <i className="fas fa-seedling"></i> Produce Listings
        </button>
        <button type="button" className={`button ${tab === 'equipment' ? 'button--primary' : 'button--ghost'}`} onClick={() => setTab('equipment')}>
          <i className="fas fa-tractor"></i> Equipment Listings
        </button>
      </div>

      {message && <p className="auth-link">{message}</p>}

      {tab === 'produce' && (
        <>
          <div className="card profile-card animate-fadeInUp">
            <h3><i className="fas fa-plus-circle" style={{ marginRight: 8, color: 'var(--accent)' }}></i>{editingListingId ? 'Edit produce listing' : 'Add a new produce listing'}</h3>
            <form onSubmit={submitListing} style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
              <label>
                <span>Title</span>
                <input required value={listingForm.title} onChange={(e) => setListingForm({ ...listingForm, title: e.target.value })} placeholder="Premium Basmati Paddy" />
              </label>
              <label>
                <span>Crop type</span>
                <input value={listingForm.cropType} onChange={(e) => setListingForm({ ...listingForm, cropType: e.target.value })} placeholder="Paddy / Wheat / Mustard" />
              </label>
              <label>
                <span>Quantity</span>
                <input required type="number" min="1" value={listingForm.quantity} onChange={(e) => setListingForm({ ...listingForm, quantity: e.target.value })} placeholder="25" />
              </label>
              <label>
                <span>Unit</span>
                <input value={listingForm.unit} onChange={(e) => setListingForm({ ...listingForm, unit: e.target.value })} placeholder="quintal" />
              </label>
              <label>
                <span>Price per unit (₹)</span>
                <input required type="number" min="1" value={listingForm.pricePerUnit} onChange={(e) => setListingForm({ ...listingForm, pricePerUnit: e.target.value })} placeholder="2350" />
              </label>
              <label>
                <span>Location</span>
                <input value={listingForm.location} onChange={(e) => setListingForm({ ...listingForm, location: e.target.value })} placeholder="Patna, Bihar" />
              </label>
              <label>
                <span>Contact number</span>
                <input required value={listingForm.contactNumber} onChange={(e) => setListingForm({ ...listingForm, contactNumber: e.target.value })} placeholder="+91 98765 43210" />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                <span>Description</span>
                <input value={listingForm.description} onChange={(e) => setListingForm({ ...listingForm, description: e.target.value })} placeholder="Quality details, harvest date, etc." />
              </label>
              <div className="button-row" style={{ gridColumn: '1 / -1' }}>
                <button className="button button--primary" type="submit">
                  <i className="fas fa-save"></i> {editingListingId ? 'Save changes' : 'Publish listing'}
                </button>
                {editingListingId && (
                  <button type="button" className="button button--ghost" onClick={() => { setEditingListingId(null); setListingForm(emptyListing); }}>Cancel</button>
                )}
              </div>
            </form>
          </div>

          <div className="cards-grid" style={{ marginTop: 18 }}>
            {loading && <p>Loading your listings...</p>}
            {!loading && listings.length === 0 && <p>You have not listed any produce yet.</p>}
            {listings.map((item, idx) => (
              <div key={item._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
                <h3>{item.title}</h3>
                <p>{item.quantity} {item.unit} • ₹{item.pricePerUnit} / {item.unit}</p>
                <p><i className="fas fa-map-marker-alt"></i> {item.location || 'Location not set'}</p>
                <p><i className="fas fa-phone"></i> {item.contactNumber}</p>
                <p style={{ fontWeight: 600, color: item.status === 'active' ? 'var(--accent)' : 'var(--dashboard-muted)' }}>
                  Status: {item.status}
                </p>
                <div className="button-row">
                  <button className="button button--ghost" type="button" onClick={() => editListing(item)}><i className="fas fa-pen"></i> Edit</button>
                  <button className="button button--ghost" type="button" onClick={() => removeListing(item._id)}><i className="fas fa-trash"></i> Remove</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'equipment' && (
        <>
          <div className="card profile-card animate-fadeInUp">
            <h3><i className="fas fa-plus-circle" style={{ marginRight: 8, color: 'var(--accent)' }}></i>{editingEquipmentId ? 'Edit equipment listing' : 'Add a new equipment listing'}</h3>
            <form onSubmit={submitEquipment} style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
              <label>
                <span>Equipment name</span>
                <input required value={equipmentForm.name} onChange={(e) => setEquipmentForm({ ...equipmentForm, name: e.target.value })} placeholder="Tractor" />
              </label>
              <label>
                <span>Type</span>
                <input value={equipmentForm.type} onChange={(e) => setEquipmentForm({ ...equipmentForm, type: e.target.value })} placeholder="Tractor / Harvester / Pump" />
              </label>
              <label>
                <span>Rate per day (₹)</span>
                <input required type="number" min="1" value={equipmentForm.ratePerDay} onChange={(e) => setEquipmentForm({ ...equipmentForm, ratePerDay: e.target.value })} placeholder="1500" />
              </label>
              <label>
                <span>Location</span>
                <input value={equipmentForm.location} onChange={(e) => setEquipmentForm({ ...equipmentForm, location: e.target.value })} placeholder="Patna, Bihar" />
              </label>
              <label>
                <span>Contact number</span>
                <input required value={equipmentForm.contactNumber} onChange={(e) => setEquipmentForm({ ...equipmentForm, contactNumber: e.target.value })} placeholder="+91 98765 43210" />
              </label>
              <label>
                <span>Availability</span>
                <select value={equipmentForm.availability} onChange={(e) => setEquipmentForm({ ...equipmentForm, availability: e.target.value })}>
                  <option value="available">Available</option>
                  <option value="booked">Booked</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                <span>Description</span>
                <input value={equipmentForm.description} onChange={(e) => setEquipmentForm({ ...equipmentForm, description: e.target.value })} placeholder="Condition, model, extra notes" />
              </label>
              <div className="button-row" style={{ gridColumn: '1 / -1' }}>
                <button className="button button--primary" type="submit">
                  <i className="fas fa-save"></i> {editingEquipmentId ? 'Save changes' : 'Publish listing'}
                </button>
                {editingEquipmentId && (
                  <button type="button" className="button button--ghost" onClick={() => { setEditingEquipmentId(null); setEquipmentForm(emptyEquipment); }}>Cancel</button>
                )}
              </div>
            </form>
          </div>

          <div className="cards-grid" style={{ marginTop: 18 }}>
            {loading && <p>Loading your equipment...</p>}
            {!loading && equipment.length === 0 && <p>You have not listed any equipment yet.</p>}
            {equipment.map((item, idx) => (
              <div key={item._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
                <h3>{item.name}</h3>
                <p>{item.type} • ₹{item.ratePerDay} / day</p>
                <p><i className="fas fa-map-marker-alt"></i> {item.location || 'Location not set'}</p>
                <p><i className="fas fa-phone"></i> {item.contactNumber}</p>
                <p style={{ fontWeight: 600, color: 'var(--accent)' }}>Status: {item.availability}</p>
                <div className="button-row">
                  <button className="button button--ghost" type="button" onClick={() => editEquipment(item)}><i className="fas fa-pen"></i> Edit</button>
                  <button className="button button--ghost" type="button" onClick={() => removeEquipment(item._id)}><i className="fas fa-trash"></i> Remove</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default ListingsManager;
