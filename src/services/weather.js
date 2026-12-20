const GEOCODING_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast";

// Get latitude and longitude from city name
export const getCityCoordinates = async (destination) => {
  try {
    const [city, country] = destination
      .split(",")
      .map((item) => item.trim());

    const response = await fetch(
      `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=100&language=en`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch location");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("Location not found");
    }

    if (country) {
      const matchedLocation = data.results.find(
        (location) =>
          location.country?.toLowerCase() === country.toLowerCase() ||
          location.country_code?.toLowerCase() === country.toLowerCase()
      );

      if (!matchedLocation) {
        throw new Error("Location not found in the specified country");
      }

      return matchedLocation;
    }

    return data.results[0];

  } catch (error) {
    console.error("Geocoding API Error:", error);
    throw error;
  }
};

// Get weather information using coordinates
export const getWeatherForecast = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&timezone=auto&forecast_days=7`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather");
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};

// Convert weather code into readable weather condition
export const getWeatherCondition = (code) => {
  if (code === 0) return "Clear Sky";
  if (code === 1) return "Mainly Clear";
  if (code === 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55].includes(code)) return "Drizzle";
  if ([56, 57].includes(code)) return "Freezing Drizzle";
  if ([61, 63, 65].includes(code)) return "Rain";
  if ([66, 67].includes(code)) return "Freezing Rain";
  if ([71, 73, 75, 77].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain Showers";
  if ([85, 86].includes(code)) return "Snow Showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";

  return "Unknown";
};

// Get complete weather information by city name
export const getWeatherByCity = async (city) => {
  const location = await getCityCoordinates(city);

  const weather = await getWeatherForecast(
    location.latitude,
    location.longitude
  );

  return {
    location,
    weather,
    condition: getWeatherCondition(
      weather.current.weather_code
    ),
  };
};