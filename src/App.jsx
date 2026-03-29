import { useWeather } from "./hooks/useWeather";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import UnitToggle from "./components/UnitToggle";
import LoadingSpinner from "./components/LoadingSpinner";

export default function App() {
  const { data, loading, error, unit, search, toggleUnit, detectLocation } =
    useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-lg flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Weather App
        </h1>

        <div className="flex items-center gap-3 w-full max-w-md">
          <SearchBar onSearch={search} onLocate={detectLocation} />
        </div>

        <UnitToggle unit={unit} onToggle={toggleUnit} />

        <div className="w-full rounded-2xl bg-white/15 backdrop-blur-lg border border-white/20 p-6 shadow-xl">
          {loading && <LoadingSpinner />}

          {error && !loading && (
            <p className="text-center text-red-200 py-8">{error}</p>
          )}

          {data && !loading && (
            <div className="flex flex-col gap-6">
              <CurrentWeather data={data} unit={unit} />
              {data.forecast?.forecastday && (
                <Forecast days={data.forecast.forecastday} unit={unit} />
              )}
            </div>
          )}

          {!data && !loading && !error && (
            <p className="text-center text-white/50 py-8">
              Search a city or allow location access to get started
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
