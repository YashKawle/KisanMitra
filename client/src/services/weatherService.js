// Live weather using Open-Meteo (free, no API key required).
// Docs: https://open-meteo.com/en/docs

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_URL = "https://geocoding-api.open-meteo.com/v1/reverse";

// Maps Open-Meteo's numeric weather codes to a human label + icon
export const decodeWeatherCode = (code) => {
  const map = {
    0: { label: "Clear sky", icon: "fa-sun", color: "#d97706" },
    1: { label: "Mainly clear", icon: "fa-sun", color: "#d97706" },
    2: { label: "Partly cloudy", icon: "fa-cloud-sun", color: "#4F8A2D" },
    3: { label: "Overcast", icon: "fa-cloud", color: "#5d7663" },
    45: { label: "Fog", icon: "fa-smog", color: "#5d7663" },
    48: { label: "Depositing rime fog", icon: "fa-smog", color: "#5d7663" },
    51: { label: "Light drizzle", icon: "fa-cloud-rain", color: "#2563eb" },
    53: { label: "Drizzle", icon: "fa-cloud-rain", color: "#2563eb" },
    55: { label: "Dense drizzle", icon: "fa-cloud-rain", color: "#2563eb" },
    61: { label: "Light rain", icon: "fa-cloud-rain", color: "#2563eb" },
    63: { label: "Rain", icon: "fa-cloud-showers-heavy", color: "#2563eb" },
    65: { label: "Heavy rain", icon: "fa-cloud-showers-heavy", color: "#1d4ed8" },
    71: { label: "Light snow", icon: "fa-snowflake", color: "#60a5fa" },
    73: { label: "Snow", icon: "fa-snowflake", color: "#60a5fa" },
    75: { label: "Heavy snow", icon: "fa-snowflake", color: "#3b82f6" },
    80: { label: "Rain showers", icon: "fa-cloud-showers-heavy", color: "#2563eb" },
    81: { label: "Rain showers", icon: "fa-cloud-showers-heavy", color: "#2563eb" },
    82: { label: "Violent rain showers", icon: "fa-cloud-showers-heavy", color: "#1d4ed8" },
    95: { label: "Thunderstorm", icon: "fa-bolt", color: "#b91c1c" },
    96: { label: "Thunderstorm with hail", icon: "fa-bolt", color: "#b91c1c" },
    99: { label: "Thunderstorm with hail", icon: "fa-bolt", color: "#b91c1c" },
  };
  return map[code] || { label: "Weather unavailable", icon: "fa-cloud", color: "#5d7663" };
};

// Fetch live current + short forecast weather for given coordinates
export const fetchWeatherByCoords = async (latitude, longitude) => {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "3",
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch weather data");
  return response.json();
};

// Search a place name -> list of matching locations (name, lat, lon, country)
export const searchLocation = async (query) => {
  if (!query || query.trim().length < 2) return [];
  const params = new URLSearchParams({ name: query, count: "5", language: "en" });
  const response = await fetch(`${GEOCODE_URL}?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to search location");
  const data = await response.json();
  return data.results || [];
};

// Reverse geocode coordinates -> a readable place name
export const reverseGeocode = async (latitude, longitude) => {
  try {
    const params = new URLSearchParams({ latitude, longitude, language: "en" });
    const response = await fetch(`${REVERSE_URL}?${params.toString()}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.results && data.results[0] ? data.results[0] : null;
  } catch (error) {
    return null;
  }
};

// Wraps the browser Geolocation API in a promise
export const getCurrentPosition = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
      (error) => reject(error),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
