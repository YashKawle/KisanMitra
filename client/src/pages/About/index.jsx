import SectionHeading from '../../components/SectionHeading';

const values = [
  { emoji: '🤝', title: 'Trust & Transparency', description: 'We build trust through transparent listings, direct communication, and fair practices that benefit every member of the agricultural community.' },
  { emoji: '🌱', title: 'Empowering Farmers', description: 'Our platform gives farmers direct access to markets, fair pricing, and modern tools to improve their livelihood and agricultural practices.' },
  { emoji: '♻️', title: 'Sustainable Agriculture', description: 'We promote eco-friendly farming practices, reduce food waste through efficient matching, and support local food systems.' },
  { emoji: '📱', title: 'Digital Inclusion', description: 'Bringing digital commerce to rural communities with a mobile-first platform that works seamlessly across devices and network conditions.' },
];

const offerings = [
  { emoji: '🌾', title: 'Marketplace', description: 'List and discover paddy, grains, and agricultural produce with direct buyer-seller connections.' },
  { emoji: '🚜', title: 'Equipment Rental', description: 'Rent or list farming machinery — tractors, harvesters, pumps — for short-term needs at fair rates.' },
  { emoji: '📊', title: 'Role Dashboards', description: 'Role-specific dashboards for farmers, traders, and millers with relevant tools and insights.' },
  { emoji: '💬', title: 'Direct Connect', description: 'Communicate directly with buyers, sellers, and service providers to negotiate and finalize deals.' },
];

const AboutPage = () => {
  return (
    <div className="page-shell">
      <main className="section">
        <div className="container about-page">
          <SectionHeading eyebrow="About KisanMitra" title="Empowering agriculture through simple digital commerce" description="KisanMitra gives farmers, traders, millers and buyers one trusted place to discover opportunities and complete transactions with confidence." />

          {/* Mission & Vision */}
          <div className="about-card about-card--wide">
            <div id="about-card1">
              <h3>🎯 Our Mission</h3>
              <p>To democratize agricultural commerce by providing a secure, transparent platform that connects farmers directly with buyers, eliminates unnecessary middlemen, enables fair pricing, and simplifies equipment rental — all while driving digital transformation in rural agriculture.</p>
            </div>
            <div id="about-card2">
              <h3>🔭 Our Vision</h3>
              <p>To create a digitally empowered agricultural ecosystem where every farmer has equal access to markets, fair prices, modern tools, and the opportunity to improve their livelihood through technology — connecting farmers, traders, and millers on one unified platform.</p>
            </div>
          </div>

          {/* What We Offer */}
          <div className="about-offerings">
            <h2 className="about-offerings__title">What We Offer</h2>
            <div className="about-offerings__grid">
              {offerings.map((item) => (
                <div key={item.title} className="about-offering-card">
                  <span className="about-offering-card__emoji">{item.emoji}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Values */}
          <div className="about-values">
            <h2 className="about-values__title">Our Values</h2>
            <div className="about-values__grid">
              {values.map((item) => (
                <div key={item.title} className="about-value-card">
                  <span className="about-value-card__emoji">{item.emoji}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Story */}
          <div className="about-card about-card--wide">
            <div id="about-card1" style={{ flex: 'none', width: '100%' }}>
              <h3>📖 Our Story</h3>
              <p>Originally built as a static brochure and dashboard concept, KisanMitra has evolved into a responsive React platform that preserves the same core mission: helping the agricultural community connect faster and trade smarter. Today, users can explore marketplace listings, rent farming equipment, access role-based dashboards, and reach out through a streamlined experience optimized for both desktop and mobile.</p>
            </div>
          </div>

          {/* Stats section */}
          <div className="about-stats">
            <div className="about-stat-card">
              <span className="about-stat-card__value">500+</span>
              <span className="about-stat-card__label">Farmers Registered</span>
            </div>
            <div className="about-stat-card">
              <span className="about-stat-card__value">50+</span>
              <span className="about-stat-card__label">Equipment Listed</span>
            </div>
            <div className="about-stat-card">
              <span className="about-stat-card__value">1,000+</span>
              <span className="about-stat-card__label">Successful Trades</span>
            </div>
            <div className="about-stat-card">
              <span className="about-stat-card__value">5+</span>
              <span className="about-stat-card__label">States Covered</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
