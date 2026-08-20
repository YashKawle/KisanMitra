import { useEffect, useState } from 'react';
import { fetchAdminSettings, updateAdminSettings } from '../../services/adminService';

const emptySettings = {
  heroEyebrow: '', heroTitle: '', heroSubtitle: '',
  aboutTitle: '', aboutSubtitle: '', aboutDescription: '',
  missionPoints: [], visionPoints: [],
  contactEmail: '', contactPhone: '', contactAddress: '',
  featuresBannerImage: '',
};

const AdminSiteContent = () => {
  const [form, setForm] = useState(emptySettings);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminSettings();
        const s = res.data.settings;
        setForm({
          ...s,
          missionPoints: (s.missionPoints || []).join('\n'),
          visionPoints: (s.visionPoints || []).join('\n'),
        });
      } catch (err) {
        setMessage(err.response?.data?.message || 'Could not load site content.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const save = async () => {
    setMessage('');
    try {
      const payload = {
        ...form,
        missionPoints: form.missionPoints.split('\n').map((s) => s.trim()).filter(Boolean),
        visionPoints: form.visionPoints.split('\n').map((s) => s.trim()).filter(Boolean),
      };
      await updateAdminSettings(payload);
      setMessage('Site content updated! Changes are now live on the homepage.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save site content.');
    }
  };

  if (loading) return <section className="section-panel"><p>Loading site content...</p></section>;

  return (
    <section className="section-panel">
      <div className="section-heading section-heading--left">
        <div className="section-icon"><i className="fas fa-pen-to-square"></i></div>
        <div>
          <h2>Site Content Editor</h2>
          <p>Edit the homepage hero, about section, mission/vision, and contact details — no code required.</p>
        </div>
      </div>
      {message && <p className="auth-link">{message}</p>}

      <div className="cards-grid">
        <div className="card profile-card animate-fadeInUp delay-1">
          <h3>Hero Section</h3>
          <label><span>Eyebrow tag</span><input value={form.heroEyebrow} onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })} /></label>
          <label><span>Hero title</span><input value={form.heroTitle} onChange={(e) => setForm({ ...form, heroTitle: e.target.value })} /></label>
          <label><span>Hero subtitle</span><input value={form.heroSubtitle} onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })} /></label>
        </div>

        <div className="card profile-card animate-fadeInUp delay-2">
          <h3>About Section</h3>
          <label><span>About title</span><input value={form.aboutTitle} onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })} /></label>
          <label><span>About subtitle</span><input value={form.aboutSubtitle} onChange={(e) => setForm({ ...form, aboutSubtitle: e.target.value })} /></label>
          <label><span>About description</span><textarea rows="3" value={form.aboutDescription} onChange={(e) => setForm({ ...form, aboutDescription: e.target.value })} /></label>
        </div>

        <div className="card profile-card animate-fadeInUp delay-3">
          <h3>Mission & Vision</h3>
          <label><span>Mission points (one per line)</span><textarea rows="5" value={form.missionPoints} onChange={(e) => setForm({ ...form, missionPoints: e.target.value })} /></label>
          <label><span>Vision points (one per line)</span><textarea rows="5" value={form.visionPoints} onChange={(e) => setForm({ ...form, visionPoints: e.target.value })} /></label>
        </div>

        <div className="card profile-card animate-fadeInUp delay-4">
          <h3>Contact Details</h3>
          <label><span>Support email</span><input value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} /></label>
          <label><span>Support phone</span><input value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} /></label>
          <label><span>Address</span><input value={form.contactAddress} onChange={(e) => setForm({ ...form, contactAddress: e.target.value })} /></label>
          <label><span>Banner image URL</span><input value={form.featuresBannerImage} onChange={(e) => setForm({ ...form, featuresBannerImage: e.target.value })} /></label>
        </div>
      </div>

      <div className="button-row" style={{ marginTop: 18 }}>
        <button className="button button--primary" type="button" onClick={save}>
          <i className="fas fa-save"></i> Publish changes to website
        </button>
      </div>
    </section>
  );
};

export default AdminSiteContent;
