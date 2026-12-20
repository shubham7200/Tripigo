
import {
  CloudSun,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudFog,
  CloudLightning,
  Droplets,
  Wind,
  MapPin,
  Thermometer,
} from "lucide-react";

import { getWeatherCondition } from "../services/weather";

const getWeatherIcon = (code) => {
  if (code === 0) return Sun;
  if ([1, 2].includes(code)) return CloudSun;
  if (code === 3) return Cloud;
  if ([45, 48].includes(code)) return CloudFog;
  if (code >= 51 && code <= 67) return CloudRain;
  if (code >= 71 && code <= 77) return CloudSnow;
  if (code >= 80 && code <= 82) return CloudRain;
  if ([85, 86].includes(code)) return CloudSnow;
  if (code >= 95) return CloudLightning;

  return CloudSun;
};

const WeatherCard = ({ data, loading, error }) => {
  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl bg-gray-100 p-6">
        Fetching destination weather...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-red-50 p-5 text-red-600">
        Weather unavailable: {error}
      </div>
    );
  }

  if (!data) return null;

  const { location, weather, condition } = data;
  const { current, daily } = weather;

  const WeatherIcon = getWeatherIcon(current.weather_code);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      {/* Current Weather */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-700 p-6 text-white md:p-8">

        <div className="flex items-center gap-2">
          <MapPin size={18} />

          <h2 className="text-lg font-semibold">
            {location.name}, {location.country}
          </h2>
        </div>

        <p className="mt-1 text-sm text-blue-100">
          Current Weather
        </p>

        <div className="my-6 flex items-center justify-between">
          <div>
            <h1 className="text-6xl font-bold">
              {Math.round(current.temperature_2m)}°C
            </h1>

            <p className="mt-2 text-lg">
              {condition}
            </p>
          </div>

          <WeatherIcon
            size={90}
            strokeWidth={1.3}
            className="text-yellow-200"
          />
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

          <div className="rounded-xl bg-white/15 p-4">
            <Droplets size={20} />
            <p className="mt-2 text-sm text-blue-100">
              Humidity
            </p>
            <p className="text-xl font-semibold">
              {current.relative_humidity_2m}%
            </p>
          </div>

          <div className="rounded-xl bg-white/15 p-4">
            <Wind size={20} />
            <p className="mt-2 text-sm text-blue-100">
              Wind Speed
            </p>
            <p className="text-xl font-semibold">
              {current.wind_speed_10m} km/h
            </p>
          </div>

          <div className="rounded-xl bg-white/15 p-4">
            <Thermometer size={20} />
            <p className="mt-2 text-sm text-blue-100">
              Today's High
            </p>
            <p className="text-xl font-semibold">
              {Math.round(daily.temperature_2m_max[0])}°C
            </p>
          </div>

        </div>
      </div>

      {/* Seven Day Forecast */}
      <div className="p-6">

        <h3 className="mb-5 text-lg font-bold text-slate-800">
          7-Day Weather Forecast
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">

          {daily.time.map((date, index) => {
            const DayIcon = getWeatherIcon(
              daily.weather_code[index]
            );

            return (
              <div
                key={date}
                className="flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center transition hover:bg-sky-50"
              >
                <p className="text-sm font-semibold text-slate-600">
                  {index === 0
                    ? "Today"
                    : new Date(date + "T00:00:00").toLocaleDateString(
                        "en-US",
                        { weekday: "short" }
                      )}
                </p>

                <DayIcon
                  size={32}
                  className="my-3 text-sky-500"
                />

                <p className="text-xs text-slate-500">
                  {getWeatherCondition(
                    daily.weather_code[index]
                  )}
                </p>

                <div className="mt-2 flex gap-2">
                  <span className="font-bold text-slate-800">
                    {Math.round(
                      daily.temperature_2m_max[index]
                    )}°
                  </span>

                  <span className="text-slate-400">
                    {Math.round(
                      daily.temperature_2m_min[index]
                    )}°
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-1 text-xs text-blue-500">
                  <Droplets size={12} />
                  {daily.precipitation_probability_max[index]}%
                </div>

              </div>
            );
          })}

        </div>

        <p className="mt-5 text-xs text-slate-400">
          Weather data provided by Open-Meteo.
          Forecasts are subject to change.
        </p>

      </div>
    </div>
  );
};

export default WeatherCard;
