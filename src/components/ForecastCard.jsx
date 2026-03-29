export default function ForecastCard({ day, unit }) {
  const date = new Date(day.date + "T00:00:00");
  const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
  const high = unit === "C" ? day.day.maxtemp_c : day.day.maxtemp_f;
  const low = unit === "C" ? day.day.mintemp_c : day.day.mintemp_f;

  return (
    <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 min-w-[90px]">
      <span className="text-sm font-medium text-white/80">{dayName}</span>
      <img
        src={`https:${day.day.condition.icon}`}
        alt={day.day.condition.text}
        className="w-10 h-10"
      />
      <span className="text-white font-semibold">{Math.round(high)}°</span>
      <span className="text-white/50 text-sm">{Math.round(low)}°</span>
    </div>
  );
}
