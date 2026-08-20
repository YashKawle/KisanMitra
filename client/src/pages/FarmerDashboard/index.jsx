import { useAuth } from '../../context/AuthContext';

const FarmerDashboardPage = () => {
  const { user } = useAuth();

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div className="section-icon">
          <i className="fas fa-chart-pie"></i>
        </div>
        <div>
          <h2>Dashboard Overview</h2>
          <p>Monitor harvest readiness, pricing, and recent activity in one place.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="card metric-card animate-fadeInUp delay-1">
          <div className="metric-icon"><i className="fas fa-seedling"></i></div>
          <div className="metric-label">
            <span>Total Crops</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +12%</span>
          </div>
          <strong className="metric-value">3</strong>
          <p className="metric-subtitle">Active Crops</p>
          <div className="metric-bottom">
            <span>This season</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-2">
          <div className="metric-icon"><i className="fas fa-calendar-check"></i></div>
          <div className="metric-label">
            <span>Upcoming Harvest</span>
            <span className="metric-trend up"><i className="fas fa-clock"></i> On track</span>
          </div>
          <strong className="metric-value">25d</strong>
          <p className="metric-subtitle">25 Days Remaining</p>
          <div className="metric-bottom">
            <span>Target: 30 days</span>
            <i className="fas fa-calendar-alt"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-3">
          <div className="metric-icon"><i className="fas fa-chart-line"></i></div>
          <div className="metric-label">
            <span>Market Price</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +5%</span>
          </div>
          <strong className="metric-value">₹2,350</strong>
          <p className="metric-subtitle">Paddy / Quintal</p>
          <div className="metric-bottom">
            <span>Above MSP</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-4">
          <div className="metric-icon"><i className="fas fa-wallet"></i></div>
          <div className="metric-label">
            <span>Total Earnings</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +18%</span>
          </div>
          <strong className="metric-value">₹45,680</strong>
          <p className="metric-subtitle">This Season</p>
          <div className="metric-bottom">
            <span>vs last season</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FarmerDashboardPage;

