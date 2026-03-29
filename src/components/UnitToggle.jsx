export default function UnitToggle({ unit, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium hover:bg-white/35 transition cursor-pointer"
    >
      {unit === "C" ? "Switch to °F" : "Switch to °C"}
    </button>
  );
}
