export default function CurrentWeather({ data, unit }) {
  const { location, current } = data;
  const temp = unit === "C" ? current.temp_c : current.temp_f;
  const feelsLike = unit === "C" ? current.feelslike_c : current.feelslike_f;
  const wind = unit === "C" ? `${current.wind_kph} km/h` : `${current.wind_mph} mph`;
  const symbol = unit === "C" ? "°C" : "°F";

  return (
    <div className="flex flex-col items-center gap-2 animate-fade-in">
      <h2 className="text-2xl font-semibold text-white">
        {location.name}, {location.country}
      </h2>
      <img
        src={`https:${current.condition.icon}`}
        alt={current.condition.text}
        className="w-20 h-20"
      />
      <p className="text-6xl font-bold text-white tracking-tight">
        {Math.round(temp)}{symbol}
      </p>
      <p className="text-lg text-white/80">{current.condition.text}</p>
      <div className="flex gap-6 mt-3 text-sm text-white/70">
        <span>Feels like {Math.round(feelsLike)}{symbol}</span>
        <span>Humidity {current.humidity}%</span>
        <span>Wind {wind}</span>
      </div>
    </div>
  );
}
