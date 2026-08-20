const TraderSupport = () => {
  const supportItems = [
    { title: 'Support Desk', icon: 'fa-headset', color: '#d97706',
      lines: ['support@kisanmitra.com', '+91 1800 456 789'] },
    { title: 'Priority Topics', icon: 'fa-list-check', color: '#2563eb',
      lines: ['Procurement disputes', 'Warehouse updates', 'Shipment tracking'] },
    { title: 'Escalation', icon: 'fa-arrow-up', color: '#2d7a4e',
      lines: ['Urgent sourcing requests receive a callback within the next business hour.'] },
  ];

  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/support-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-headset" style={{ marginRight: 10 }}></i>Trader Support</h3>
          <p>Get assistance for delivery, payments, and sourcing requests from our team.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-headset"></i>
        </div>
        <div>
          <h2>Help & Support</h2>
          <p>We are here to assist you with all your trading and procurement needs.</p>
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

export default TraderSupport;
