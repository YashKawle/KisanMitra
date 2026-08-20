import { useEffect, useState } from 'react';
import {
  fetchWeatherByCoords,
  searchLocation,
  reverseGeocode,
  getCurrentPosition,
  decodeWeatherCode,
} from '../../services/weatherService';

const dayLabel = (dateStr, index) => {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' });
};

const WeatherWidget = () => {
  const [placeName, setPlaceName] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);

  const loadWeatherForCoords = async (latitude, longitude, label) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchWeatherByCoords(latitude, longitude);
      setWeather(data);
      if (label) {
        setPlaceName(label);
      } else {
        const place = await reverseGeocode(latitude, longitude);
        setPlaceName(place ? `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}` : 'Your location');
      }
    } catch (err) {
      setError('Could not load live weather right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const useMyLocation = async () => {
    setLoading(true);
    setError('');
    try {
      const { latitude, longitude } = await getCurrentPosition();
      await loadWeatherForCoords(latitude, longitude);
    } catch (err) {
      setError('Location access was denied. Search for a city instead.');
      setLoading(false);
    }
  };

  useEffect(() => {
    useMyLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      setSearching(true);
      try {
        const results = await searchLocation(query);
        setSuggestions(results);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const chooseSuggestion = (place) => {
    setSuggestions([]);
    setQuery('');
    const label = `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}${place.country ? ', ' + place.country : ''}`;
    loadWeatherForCoords(place.latitude, place.longitude, label);
  };

  const current = weather?.current;
  const currentInfo = current ? decodeWeatherCode(current.weather_code) : null;

  return (
    <div className="weather-widget">
      <div className="weather-widget__search">
        <div className="weather-widget__search-input">
          <i className="fas fa-map-marker-alt" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Change location (search a city)"
          />
        </div>
        <button type="button" className="button button--ghost" onClick={useMyLocation}>
          <i className="fas fa-location-crosshairs" /> Use my location
        </button>
        {suggestions.length > 0 && (
          <ul className="weather-widget__suggestions">
            {suggestions.map((place) => (
              <li key={`${place.id}-${place.latitude}`}>
                <button type="button" onClick={() => chooseSuggestion(place)}>
                  {place.name}{place.admin1 ? `, ${place.admin1}` : ''}{place.country ? `, ${place.country}` : ''}
                </button>
              </li>
            ))}
          </ul>
        )}
        {searching && <p className="weather-widget__hint">Searching...</p>}
      </div>

      {loading && <p className="weather-widget__hint">Fetching live weather...</p>}
      {error && <p className="weather-widget__error">{error}</p>}

      {!loading && current && currentInfo && (
        <>
          <div className="card weather-card weather-card--current animate-fadeInUp">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 12, background: `${currentInfo.color}15`, color: currentInfo.color, fontSize: '1.2rem'
              }}>
                <i className={`fas ${currentInfo.icon}`} />
              </div>
              <div>
                <h3 style={{ margin: 0 }}>{placeName || 'Current location'}</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--dashboard-muted)' }}>Live weather</span>
              </div>
            </div>
            <div className="weather-temp" style={{ marginBottom: 10 }}>
              {Math.round(current.temperature_2m)}°C • {currentInfo.label}
            </div>
            <div className="weather-detail">
              <i className="fas fa-tint" />
              <span>Humidity: {current.relative_humidity_2m}%</span>
            </div>
            <div className="weather-detail">
              <i className="fas fa-wind" />
              <span>Wind: {Math.round(current.wind_speed_10m)} km/h</span>
            </div>
          </div>

          <div className="stats-grid">
            {weather.daily?.time?.slice(0, 3).map((date, idx) => {
              const info = decodeWeatherCode(weather.daily.weather_code[idx]);
              return (
                <div key={date} className={`card weather-card animate-fadeInUp delay-${idx + 1}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                    <div style={{
                      width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      borderRadius: 12, background: `${info.color}15`, color: info.color, fontSize: '1.2rem'
                    }}>
                      <i className={`fas ${info.icon}`} />
                    </div>
                    <h3 style={{ margin: 0 }}>{dayLabel(date, idx)}</h3>
                  </div>
                  <div className="weather-temp" style={{ marginBottom: 10 }}>{info.label}</div>
                  <div className="weather-detail">
                    <i className="fas fa-temperature-high" />
                    <span>High: {Math.round(weather.daily.temperature_2m_max[idx])}°C</span>
                  </div>
                  <div className="weather-detail">
                    <i className="fas fa-temperature-low" />
                    <span>Low: {Math.round(weather.daily.temperature_2m_min[idx])}°C</span>
                  </div>
                  <div className="weather-detail">
                    <i className="fas fa-cloud-rain" />
                    <span>Rain chance: {weather.daily.precipitation_probability_max[idx]}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherWidget;
