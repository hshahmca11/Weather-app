const API_KEY = "d7eb6e19c3fa46d6bf054318262903";
const BASE_URL = "https://api.weatherapi.com/v1";

export async function fetchWeather(query) {
  const response = await fetch(
    `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=5&aqi=no`
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || "City not found");
  }

  return response.json();
}
