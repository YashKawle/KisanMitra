const UserSupport = () => {
  const supportItems = [
    { title: 'Need help?', icon: 'fa-headset', color: '#4F8A2D',
      lines: ['Email: support@kisanmitra.in', 'Phone: +91 90000 00000', 'Response within 2 hours during business hours.'] },
    { title: 'Common topics', icon: 'fa-list', color: '#2563eb',
      lines: ['How to buy or rent from a listing', 'Contacting a seller directly', 'Reporting a suspicious listing'] },
    { title: 'Recommended next step', icon: 'fa-lightbulb', color: '#d97706',
      lines: ['Use the Marketplace or Equipment pages to browse, then tap Contact seller to view their number.'] },
  ];

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/support-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-headset" style={{ marginRight: 10 }}></i>Support</h3>
          <p>Reach out for help with buying, renting, or listing on KisanMitra.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-headset"></i>
        </div>
        <div>
          <h2>Help & Support</h2>
          <p>We are here to help. Get quick assistance for any query.</p>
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

export default UserSupport;
