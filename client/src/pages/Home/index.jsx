import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../../components/Reveal';
import Ticker from '../../components/Ticker';
import AnimatedCounter from '../../components/AnimatedCounter';
import { fetchPublicSettings } from '../../services/settingsService';

const defaultSettings = {
  heroEyebrow: 'Trusted agri marketplace',
  heroTitle: 'Connecting Farmers, Buyers, Agri services in one place.',
  heroSubtitle: 'KisanMitra helps farmers trade paddy, rent equipment, and connect with local buyers and millers with confidence.',
  aboutTitle: 'About us',
  aboutSubtitle: 'A purpose-built platform for modern agriculture',
  aboutDescription: 'KisanMitra brings farmers, traders, millers, and buyers into one trusted digital marketplace where sourcing, pricing, and transactions become more transparent and efficient.',
  missionPoints: [
    'Provide a secure platform for direct paddy trading.',
    'Eliminate unnecessary middlemen.',
    'Enable fair pricing and transparent transactions.',
    'Simplify equipment rental and warehouse management.',
  ],
  visionPoints: [
    'Empower farmers through digital technology.',
    'Create a transparent agricultural marketplace.',
    'Connect farmers, traders, and rice millers on one platform.',
    'Promote sustainable and efficient agriculture.',
  ],
};

// Split the (possibly admin-edited) hero title into staggered word spans.
// The final word is treated as the "accent" word for a subtle italic highlight.
const AnimatedTitle = ({ text }) => {
  const words = text.split(' ');
  return (
    <h1 className="harvest-hero__title">
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`word ${idx === words.length - 1 ? 'word--accent' : ''}`}
          style={{ animationDelay: `${idx * 90 + 200}ms`, marginRight: '0.28em' }}
        >
          {word}
        </span>
      ))}
    </h1>
  );
};

const bentoFeatures = [
  {
    title: 'List produce in minutes',
    description: 'Publish quantity, price, and location. Your listing goes live on the marketplace instantly, with your contact number attached.',
    icon: 'fa-seedling',
    size: 'wide',
    tone: '#4F8A2D',
  },
  {
    title: 'Zero commission',
    description: 'Deals stay direct between you and the buyer. KisanMitra never takes a cut.',
    icon: 'fa-hand-holding-dollar',
    size: 'narrow',
    tone: '#D9A441',
  },
  {
    title: 'Rent equipment nearby',
    description: 'Tractors, harvesters, and pumps from farmers near you, booked by the day.',
    icon: 'fa-tractor',
    size: 'narrow',
    tone: '#2B5A25',
  },
  {
    title: 'Live weather on your dashboard',
    description: 'Every farmer dashboard shows real-time weather for the current location, or any village you search for.',
    icon: 'fa-cloud-sun',
    size: 'half',
    tone: '#3d7a5a',
  },
  {
    title: 'Talk directly, decide faster',
    description: 'Contact numbers are shared openly so you can negotiate price and pickup without waiting on a middleman.',
    icon: 'fa-phone-volume',
    size: 'half',
    tone: '#B5473A',
  },
];

const processSteps = [
  { title: 'Create your listing', description: 'Add crop or equipment details, your price, and location from your dashboard.' },
  { title: 'Go live on the marketplace', description: 'Your listing appears instantly for every buyer and renter browsing KisanMitra.' },
  { title: 'Get contacted directly', description: 'Interested buyers call the number on your listing — no waiting on approvals.' },
  { title: 'Close the deal', description: 'Agree on price and pickup, then track the transaction from your dashboard.' },
];

const testimonials = [
  { quote: 'I listed 30 quintals of paddy on a Tuesday morning and had three buyers call before evening.', name: 'Ramesh Yadav', role: 'Farmer, Nalanda' },
  { quote: 'Renting out my harvester between seasons pays for its own maintenance now.', name: 'Suresh Prasad', role: 'Farmer, Muzaffarpur' },
  { quote: 'I source paddy for my mill from four districts without a single broker call.', name: 'Anita Kumari', role: 'Miller, Patna' },
  { quote: 'The weather panel alone saves me a phone call to the extension office every morning.', name: 'Dilip Singh', role: 'Farmer, Gaya' },
  { quote: 'As a trader, seeing live listings with real contact numbers cuts my sourcing time in half.', name: 'Manoj Thakur', role: 'Trader, Bhagalpur' },
];

const HomePage = () => {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchPublicSettings();
        const s = res.data.settings;
        setSettings({
          heroEyebrow: s.heroEyebrow || defaultSettings.heroEyebrow,
          heroTitle: s.heroTitle || defaultSettings.heroTitle,
          heroSubtitle: s.heroSubtitle || defaultSettings.heroSubtitle,
          aboutTitle: s.aboutTitle || defaultSettings.aboutTitle,
          aboutSubtitle: s.aboutSubtitle || defaultSettings.aboutSubtitle,
          aboutDescription: s.aboutDescription || defaultSettings.aboutDescription,
          missionPoints: s.missionPoints?.length ? s.missionPoints : defaultSettings.missionPoints,
          visionPoints: s.visionPoints?.length ? s.visionPoints : defaultSettings.visionPoints,
        });
      } catch (err) {
        // keep defaults if the API isn't reachable yet
      }
    };
    load();
  }, []);

  return (
    <div className="harvest-page">
      <Ticker />

      <section className="harvest-hero">
        <div className="harvest-hero__inner">
          <div>
            <span className="harvest-hero__stamp"><i className="fas fa-stamp"></i> {settings.heroEyebrow}</span>
            <AnimatedTitle text={settings.heroTitle} />
            <p className="harvest-hero__subtitle">{settings.heroSubtitle}</p>
            <div className="harvest-hero__actions">
              <Link to="/marketplace" className="hv-btn hv-btn--solid">
                <i className="fas fa-store"></i> Explore marketplace
              </Link>
              <Link to="/equipment" className="hv-btn hv-btn--outline">
                <i className="fas fa-tractor"></i> Browse equipment
              </Link>
              <Link to="/register" className="hv-btn hv-btn--outline">
                Get started free
              </Link>
            </div>
          </div>

          <div className="harvest-hero__card">
            <div className="harvest-hero__card-label"><span className="dot"></span> Today on KisanMitra</div>
            <div className="harvest-hero__stat-row"><span className="label">Active listings</span><span className="value">1,240+</span></div>
            <div className="harvest-hero__stat-row"><span className="label">Districts covered</span><span className="value">27</span></div>
            <div className="harvest-hero__stat-row"><span className="label">Avg. response time</span><span className="value">~4 hrs</span></div>
            <div className="harvest-hero__stat-row"><span className="label">Platform commission</span><span className="value">₹0</span></div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="trust-strip__track">
          {[...Array(2)].map((_, i) => (
            <span key={i} style={{ display: 'inline-flex' }}>
              <span className="trust-strip__item">500+ farmers onboarded</span>
              <span className="trust-strip__item">Zero commission trading</span>
              <span className="trust-strip__item">Live weather on every dashboard</span>
              <span className="trust-strip__item">Direct contact, no middlemen</span>
              <span className="trust-strip__item">27 districts and counting</span>
            </span>
          ))}
        </div>
      </div>

      <section id="about-us" className="hv-section">
        <div className="hv-container ledger-grid">
          <Reveal>
            <div className="ledger-card">
              <p className="hv-eyebrow">Why KisanMitra</p>
              <h2 className="hv-heading" style={{ maxWidth: 'none' }}>{settings.aboutTitle}</h2>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--hv-forest)', margin: '0 0 0.8rem' }}>{settings.aboutSubtitle}</h4>
              <p className="hv-lede" style={{ maxWidth: 'none' }}>{settings.aboutDescription}</p>
              <ul>
                {settings.missionPoints.slice(0, 4).map((point) => (
                  <li key={point}><i className="fas fa-check-circle"></i> {point}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="ledger-photo-stack">
              <img className="ledger-photo ledger-photo--main" src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80" alt="Green agricultural field with crops" />
              <img className="ledger-photo ledger-photo--tag" src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=80" alt="Farmer inspecting paddy harvest" />
              <div className="ledger-stamp-badge">Farmer Verified Network</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="hv-section hv-section--dark">
        <div className="hv-container">
          <Reveal>
            <p className="hv-eyebrow">By the numbers</p>
            <h2 className="hv-heading">A growing grain economy, one listing at a time</h2>
          </Reveal>
          <div className="hv-stats-grid">
            <Reveal delay={0}><div className="hv-stat-card"><AnimatedCounter value={512} suffix="+" /><span className="stat-label">Farmers onboarded</span></div></Reveal>
            <Reveal delay={100}><div className="hv-stat-card"><AnimatedCounter value={27} /><span className="stat-label">Districts covered</span></div></Reveal>
            <Reveal delay={200}><div className="hv-stat-card"><AnimatedCounter value={1240} suffix="+" /><span className="stat-label">Active listings</span></div></Reveal>
            <Reveal delay={300}><div className="hv-stat-card"><AnimatedCounter value={0} prefix="₹" /><span className="stat-label">Commission charged</span></div></Reveal>
          </div>
        </div>
      </section>

      <section id="features" className="hv-section">
        <div className="hv-container">
          <Reveal>
            <p className="hv-eyebrow">Core services</p>
            <h2 className="hv-heading">Everything you need to trade and grow</h2>
            <p className="hv-lede">From listing produce to renting equipment, KisanMitra supports the full farming value chain with practical tools built for real agricultural business.</p>
          </Reveal>
          <div className="bento-grid">
            {bentoFeatures.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 80} className={`bento-card bento-card--${feature.size}`}>
                <span className="bento-card__tape" aria-hidden="true"></span>
                <div className="bento-card__icon" style={{ background: `${feature.tone}18`, color: feature.tone }}>
                  <i className={`fas ${feature.icon}`}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="hv-section" style={{ background: 'var(--hv-cream)' }}>
        <div className="hv-container">
          <Reveal>
            <p className="hv-eyebrow">How it works</p>
            <h2 className="hv-heading">Four steps from field to buyer</h2>
            <p className="hv-lede">A genuine, ordered process — the same one every listing follows, from creation to a closed deal.</p>
          </Reveal>
          <div className="process-rail">
            <div className="process-rail__line" aria-hidden="true"></div>
            <div className="process-grid">
              {processSteps.map((step, idx) => (
                <Reveal key={step.title} delay={idx * 100} className="process-step">
                  <div className="process-step__num">{String(idx + 1).padStart(2, '0')}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="hv-section">
        <div className="hv-container">
          <Reveal>
            <p className="hv-eyebrow">From the community</p>
            <h2 className="hv-heading">Farmers, traders, and millers on KisanMitra</h2>
          </Reveal>
          <div className="testimonial-strip">
            <div className="testimonial-track">
              {[...testimonials, ...testimonials].map((t, idx) => (
                <div className="testimonial-card" key={`${t.name}-${idx}`}>
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <div className="testimonial-card__who">
                    <span className="testimonial-avatar">{t.name.split(' ').map((n) => n[0]).join('')}</span>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="hv-section">
        <div className="hv-container">
          <Reveal>
            <div className="hv-cta">
              <div className="hv-cta__inner">
                <p className="hv-eyebrow" style={{ justifyContent: 'center' }}>Join KisanMitra</p>
                <h2>Your next buyer is already searching the marketplace.</h2>
                <p>Create your free account, list your first crop or piece of equipment, and start getting direct calls today.</p>
                <div className="hv-cta__actions">
                  <Link to="/register" className="hv-btn hv-btn--solid"><i className="fas fa-user-plus"></i> Create free account</Link>
                  <Link to="/marketplace" className="hv-btn hv-btn--outline"><i className="fas fa-arrow-right"></i> See live listings</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
