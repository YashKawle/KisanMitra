import { useEffect, useState } from 'react';
import { fetchAllEquipmentAdmin, updateEquipmentAdminApi, deleteEquipmentAdminApi } from '../../services/adminService';

const AdminEquipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAllEquipmentAdmin();
      setEquipment(res.data.equipment || []);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load equipment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggleStatus = async (item) => {
    const nextStatus = item.status === 'active' ? 'inactive' : 'active';
    try {
      await updateEquipmentAdminApi(item._id, { status: nextStatus });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update equipment.');
    }
  };

  const remove = async (id) => {
    try {
      await deleteEquipmentAdminApi(id);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not delete equipment.');
    }
  };

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon"><i className="fas fa-tractor"></i></div>
        <div>
          <h2>Manage Equipment Listings</h2>
          <p>Moderate every equipment rental listing published across all roles.</p>
        </div>
      </div>
      {message && <p className="auth-link">{message}</p>}
      <div className="cards-grid">
        {loading && <p>Loading equipment...</p>}
        {!loading && equipment.length === 0 && <p>No equipment listed yet.</p>}
        {equipment.map((item, idx) => (
          <div key={item._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
            <h3>{item.name}</h3>
            <p>{item.type} • ₹{item.ratePerDay} / day</p>
            <p><i className="fas fa-user"></i> {item.owner?.name} ({item.owner?.phone || item.contactNumber})</p>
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

export default AdminEquipment;
