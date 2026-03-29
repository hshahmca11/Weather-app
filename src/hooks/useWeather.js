import { useState, useEffect, useCallback } from "react";
import { fetchWeather } from "../utils/api";

export function useWeather() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState(() => localStorage.getItem("unit") || "C");

  const search = useCallback(async (query) => {
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchWeather(query);
      setData(result);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleUnit = useCallback(() => {
    setUnit((prev) => {
      const next = prev === "C" ? "F" : "C";
      localStorage.setItem("unit", next);
      return next;
    });
  }, []);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => search(`${pos.coords.latitude},${pos.coords.longitude}`),
      () => setError("Location access denied")
    );
  }, [search]);

  useEffect(() => {
    detectLocation();
  }, [detectLocation]);

  return { data, loading, error, unit, search, toggleUnit, detectLocation };
}
