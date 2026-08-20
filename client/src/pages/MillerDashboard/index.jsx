import { useAuth } from '../../context/AuthContext';

const MillerDashboardPage = () => {
  const { user } = useAuth();

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div className="section-icon">
          <i className="fas fa-industry"></i>
        </div>
        <div>
          <h2>Dashboard Overview</h2>
          <p>Track inventory, production, and daily sales from a single place.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="card metric-card animate-fadeInUp delay-1">
          <div className="metric-icon"><i className="fas fa-wheat-awn"></i></div>
          <div className="metric-label">
            <span>Paddy Stock</span>
            <span className="metric-trend down"><i className="fas fa-arrow-down"></i> Restock soon</span>
          </div>
          <strong className="metric-value">1200</strong>
          <p className="metric-subtitle">Quintal</p>
          <div className="metric-bottom">
            <span>Capacity: 2000 qtl</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-2">
          <div className="metric-icon"><i className="fas fa-tools"></i></div>
          <div className="metric-label">
            <span>Rice Production</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +8%</span>
          </div>
          <strong className="metric-value">350</strong>
          <p className="metric-subtitle">Quintal</p>
          <div className="metric-bottom">
            <span>This week</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-3">
          <div className="metric-icon"><i className="fas fa-boxes-stacked"></i></div>
          <div className="metric-label">
            <span>Rice Stock</span>
            <span className="metric-trend up"><i className="fas fa-check-circle"></i> Healthy</span>
          </div>
          <strong className="metric-value">620</strong>
          <p className="metric-subtitle">Quintal</p>
          <div className="metric-bottom">
            <span>Ready for dispatch</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-4">
          <div className="metric-icon"><i className="fas fa-rupee-sign"></i></div>
          <div className="metric-label">
            <span>Today's Sales</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +22%</span>
          </div>
          <strong className="metric-value">₹1,75,000</strong>
          <p className="metric-subtitle">Total</p>
          <div className="metric-bottom">
            <span>vs yesterday</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MillerDashboardPage;

