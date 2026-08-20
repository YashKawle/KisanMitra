import { useEffect, useState } from 'react';
import { fetchAllUsers, createUserApi, updateUserApi, deleteUserApi } from '../../services/adminService';

const emptyForm = { name: '', email: '', password: '', role: 'user', phone: '', location: '' };

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAllUsers();
      setUsers(res.data.users || []);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      if (editingId) {
        const payload = { ...form };
        if (!payload.password) delete payload.password;
        await updateUserApi(editingId, payload);
        setMessage('User updated successfully.');
      } else {
        await createUserApi(form);
        setMessage('User created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save user.');
    }
  };

  const editUser = (u) => {
    setEditingId(u._id);
    setForm({ name: u.name, email: u.email, password: '', role: u.role, phone: u.phone || '', location: u.location || '' });
  };

  const toggleActive = async (u) => {
    try {
      await updateUserApi(u._id, { isActive: !u.isActive });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update user.');
    }
  };

  const removeUser = async (id) => {
    try {
      await deleteUserApi(id);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not delete user.');
    }
  };

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon"><i className="fas fa-users-gear"></i></div>
        <div>
          <h2>Manage Users</h2>
          <p>Add, edit, disable, change roles, or remove any user on the platform.</p>
        </div>
      </div>

      {message && <p className="auth-link">{message}</p>}

      <div className="card profile-card animate-fadeInUp">
        <h3>{editingId ? 'Edit user' : 'Add a new user'}</h3>
        <form onSubmit={submit} style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <label><span>Name</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label><span>Email</span><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label><span>Password{editingId ? ' (leave blank to keep)' : ''}</span><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editingId} /></label>
          <label>
            <span>Role</span>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="user">User</option>
              <option value="farmer">Farmer</option>
              <option value="trader">Trader</option>
              <option value="miller">Miller</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <label><span>Phone</span><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label><span>Location</span><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
          <div className="button-row" style={{ gridColumn: '1 / -1' }}>
            <button className="button button--primary" type="submit"><i className="fas fa-save"></i> {editingId ? 'Save changes' : 'Create user'}</button>
            {editingId && <button type="button" className="button button--ghost" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="cards-grid" style={{ marginTop: 18 }}>
        {loading && <p>Loading users...</p>}
        {!loading && users.map((u, idx) => (
          <div key={u._id} className={`card animate-fadeInUp delay-${(idx % 4) + 1}`}>
            <h3>{u.name}</h3>
            <p><i className="fas fa-envelope"></i> {u.email}</p>
            <p style={{ textTransform: 'capitalize' }}><i className="fas fa-user-tag"></i> Role: {u.role}</p>
            <p><i className="fas fa-phone"></i> {u.phone || 'Not provided'}</p>
            <p style={{ fontWeight: 600, color: u.isActive ? 'var(--accent)' : '#b91c1c' }}>
              {u.isActive ? 'Active' : 'Disabled'}
            </p>
            <div className="button-row">
              <button className="button button--ghost" type="button" onClick={() => editUser(u)}><i className="fas fa-pen"></i> Edit</button>
              <button className="button button--ghost" type="button" onClick={() => toggleActive(u)}>
                <i className={`fas ${u.isActive ? 'fa-ban' : 'fa-check'}`}></i> {u.isActive ? 'Disable' : 'Enable'}
              </button>
              <button className="button button--ghost" type="button" onClick={() => removeUser(u._id)}><i className="fas fa-trash"></i> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdminUsers;
