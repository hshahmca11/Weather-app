import { useState } from "react";

export default function SearchBar({ onSearch, onLocate }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city..."
        className="flex-1 px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 outline-none focus:border-white/60 transition"
      />
      <button
        type="submit"
        className="px-5 py-3 rounded-xl bg-white/25 backdrop-blur-sm border border-white/30 text-white hover:bg-white/35 transition cursor-pointer"
      >
        Search
      </button>
      <button
        type="button"
        onClick={onLocate}
        title="Use my location"
        className="px-3 py-3 rounded-xl bg-white/25 backdrop-blur-sm border border-white/30 text-white hover:bg-white/35 transition cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" /><path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
        </svg>
      </button>
    </form>
  );
}
