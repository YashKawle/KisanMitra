const MillerSupport = () => {
  const supportItems = [
    { title: 'Operations Help', icon: 'fa-phone', color: '#2563eb',
      lines: ['Call: +91 98765 11223', 'Email: millops@kisanmitra.com'] },
    { title: 'Service Requests', icon: 'fa-tools', color: '#d97706',
      lines: ['Maintenance scheduling', 'Purchase planning', 'Inventory alerts'] },
    { title: 'Priority queue', icon: 'fa-clock', color: '#2d7a4e',
      lines: ['Dispatch delays and quality checks are prioritized every afternoon.'] },
  ];

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/support-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-headset" style={{ marginRight: 10 }}></i>Miller Support</h3>
          <p>Resolve logistics, quality, and production issues quickly with our dedicated team.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-headset"></i>
        </div>
        <div>
          <h2>Help Center</h2>
          <p>Get expert assistance for all your mill operations and business needs.</p>
        </div>
      </div>
      <div className="cards-grid">
        {supportItems.map((item, idx) => (
          <div key={item.title} className={`card support-card animate-fadeInUp delay-${idx + 1}`}>
            <div className="support-icon" style={{ background: `${item.color}15`, color: item.color }}>
              <i className={`fas ${item.icon}`}></i>
            </div>
            <h3>{item.title}</h3>
            {item.lines.map((line, i) => (
              <p key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left', width: '100%' }}>
                <i className="fas fa-angle-right" style={{ color: item.color, fontSize: '0.8rem' }}></i>
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default MillerSupport;

