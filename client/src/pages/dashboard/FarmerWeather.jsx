import WeatherWidget from '../../components/WeatherWidget';

const FarmerWeather = () => {
  return (
    <section className="section-panel">
      <div className="banner-card animate-fadeInUp" style={{ backgroundImage: 'url(/images/weather-banner.jpg)' }}>
        <div className="banner-content">
          <h3><i className="fas fa-cloud-sun" style={{ marginRight: 10 }}></i>Weather Report</h3>
          <p>Live weather for your current location, with a 3-day outlook. Search any place to check conditions there instead.</p>
        </div>
      </div>
      <div className="section-heading section-heading--left">
        <div className="section-icon">
          <i className="fas fa-cloud-sun"></i>
        </div>
        <div>
          <h2>Weather & Advisory</h2>
          <p>Plan your farm activities based on accurate, real-time weather insights.</p>
        </div>
      </div>
      <WeatherWidget />
    </section>
  );
};

export default FarmerWeather;
