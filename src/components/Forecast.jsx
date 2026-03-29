import ForecastCard from "./ForecastCard";

export default function Forecast({ days, unit }) {
  return (
    <div className="animate-fade-in">
      <h3 className="text-white/70 text-sm font-medium mb-3 uppercase tracking-wider">
        5-Day Forecast
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {days.map((day) => (
          <ForecastCard key={day.date} day={day} unit={unit} />
        ))}
      </div>
    </div>
  );
}
