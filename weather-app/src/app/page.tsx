"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");

  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  const getWeather = async () => {
    setError("");
    setWeather(null);

    if (!city) {
      setError("Please enter a city");
      return;
    }

    if (!apiKey) {
      setError("Missing API key. Set NEXT_PUBLIC_WEATHER_API_KEY.");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();

      if (Number(data.cod) !== 200) {
        setError("City not found");
        return;
      }

      setWeather(data);
    } catch {
      setError("Something went wrong");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          <span className={styles.badge}>Live Weather</span>
          <h1>Weather Lens</h1>
          <p>See current conditions in any city, instantly.</p>
        </header>

        <div className={styles.form}>
          <label className={styles.label}>
            City
            <input
              type="text"
              placeholder="Enter a city"
              className={styles.input}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>
          <button onClick={getWeather} className={styles.button}>
            Get Weather
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        {!error && !weather && (
          <p className={styles.helper}>Try cities like Jaipur, London, or Seoul.</p>
        )}

        {weather && (
          <div className={styles.results}>
            <div className={styles.tempRow}>
              <h2>{weather.name}</h2>
              <span className={styles.temp}>
                {Math.round(weather.main.temp)}°C
              </span>
            </div>
            <p className={styles.description}>{weather.weather[0].description}</p>
            <div className={styles.metrics}>
              <div>
                <span className={styles.metricLabel}>Humidity</span>
                <span className={styles.metricValue}>
                  {weather.main.humidity}%
                </span>
              </div>
              <div>
                <span className={styles.metricLabel}>Wind</span>
                <span className={styles.metricValue}>{weather.wind.speed} m/s</span>
              </div>
              <div>
                <span className={styles.metricLabel}>Feels like</span>
                <span className={styles.metricValue}>
                  {Math.round(weather.main.feels_like)}°C
                </span>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
