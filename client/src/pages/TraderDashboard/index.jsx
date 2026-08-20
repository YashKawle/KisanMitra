import { useAuth } from '../../context/AuthContext';

const TraderDashboardPage = () => {
  const { user } = useAuth();

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div className="section-icon">
          <i className="fas fa-handshake"></i>
        </div>
        <div>
          <h2>Dashboard Overview</h2>
          <p>Review buyer demand, inventory health, and current spending in one view.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="card metric-card animate-fadeInUp delay-1">
          <div className="metric-icon"><i className="fas fa-shopping-cart"></i></div>
          <div className="metric-label">
            <span>Total Purchases</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +15%</span>
          </div>
          <strong className="metric-value">320</strong>
          <p className="metric-subtitle">Quintal</p>
          <div className="metric-bottom">
            <span>This month</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-2">
          <div className="metric-icon"><i className="fas fa-warehouse"></i></div>
          <div className="metric-label">
            <span>Total Inventory</span>
            <span className="metric-trend up"><i className="fas fa-check-circle"></i> Stable</span>
          </div>
          <strong className="metric-value">850</strong>
          <p className="metric-subtitle">Quintal</p>
          <div className="metric-bottom">
            <span>Across warehouses</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-3">
          <div className="metric-icon"><i className="fas fa-truck-loading"></i></div>
          <div className="metric-label">
            <span>Today's Purchases</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +7%</span>
          </div>
          <strong className="metric-value">45</strong>
          <p className="metric-subtitle">Quintal</p>
          <div className="metric-bottom">
            <span>3 transactions</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        <div className="card metric-card animate-fadeInUp delay-4">
          <div className="metric-icon"><i className="fas fa-chart-bar"></i></div>
          <div className="metric-label">
            <span>Total Spending</span>
            <span className="metric-trend up"><i className="fas fa-arrow-up"></i> +11%</span>
          </div>
          <strong className="metric-value">₹7,85,200</strong>
          <p className="metric-subtitle">This Month</p>
          <div className="metric-bottom">
            <span>vs last month</span>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TraderDashboardPage;

