import React, { useState, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchPets } from "../api";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { PETS as FALLBACK } from "../data/staticData";

const TAG_COLORS = {
  Friendly:  "bg-sky-100 text-sky-700",
  Calm:      "bg-purple-100 text-purple-700",
  Playful:   "bg-amber-100 text-amber-700",
  Loving:    "bg-pink-100 text-pink-700",
  Energetic: "bg-orange-100 text-orange-700",
  Curious:   "bg-teal-100 text-teal-700",
  Featured:  "bg-yellow-100 text-yellow-700",
  New:       "bg-emerald-100 text-emerald-700",
  Urgent:    "bg-red-100 text-red-700",
};

const FILTERS = [
  { label: "All",   emoji: "🐾" },
  { label: "Dog",   emoji: "🐶" },
  { label: "Cat",   emoji: "🐱" },
  { label: "Bird",  emoji: "🦜" },
  { label: "Other", emoji: "🐰" },
];

const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm animate-pulse">
    <div className="h-52 bg-slate-200" />
    <div className="p-4 space-y-2.5">
      <div className="h-4 bg-slate-200 rounded-full w-2/3" />
      <div className="h-3 bg-slate-100 rounded-full w-1/2" />
    </div>
  </div>
);

const PetCard = ({ pet, index }) => (
  <Link to={`/pet/${pet._id || pet.id}`} className="group block animate-fadeUp" style={{ animationDelay: `${index * 60}ms` }}>
    <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1.5 bg-white h-full flex flex-col">
      <div className="relative h-52 overflow-hidden flex-none">
        <img src={pet.image} alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
        {pet.tag && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${TAG_COLORS[pet.tag] ?? "bg-white/80 text-slate-700"}`}>
            {pet.tag}
          </span>
        )}
        <span className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-full font-medium">
          <MapPin size={9} /> {pet.distance} km
        </span>
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-3">
          <h3 className="text-white font-bold text-base leading-tight">{pet.name}</h3>
          <p className="text-white/70 text-xs mt-0.5">{pet.breed}</p>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-3 mt-auto">
        <div className="flex items-center gap-2">
          <span className="badge bg-slate-100 text-slate-600 text-[10px]">{pet.type}</span>
          <span className="text-xs text-slate-400">{pet.age} old</span>
        </div>
        <span className="text-xs font-bold text-emerald-600 group-hover:underline">Adopt →</span>
      </div>
    </div>
  </Link>
);

const Pets = () => {
  const [params, setParams] = useSearchParams();
  const [pets, setPets]     = useState([]);
  const [total, setTotal]   = useState(0);
  const [pages, setPages]   = useState(1);
  const [loading, setLoading] = useState(true);
  const [page, setPage]     = useState(1);

  const filter = params.get("type") || "All";
  const search = params.get("search") || "";
  const sort   = params.get("sort") || "distance";

  const load = useCallback(async (reset = false) => {
    setLoading(true);
    try {
      const { data } = await fetchPets({ type: filter === "All" ? undefined : filter, search, sort, page: reset ? 1 : page, limit: 9 });
      if (data?.success) {
        setPets(prev => reset ? data.pets : [...prev, ...data.pets]);
        setTotal(data.total); setPages(data.pages);
      }
    } catch {
      // fallback to static data
      let list = FALLBACK;
      if (filter !== "All") list = list.filter(p => p.type === filter);
      if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.breed.toLowerCase().includes(search.toLowerCase()));
      setPets(reset ? list : [...pets, ...list]);
      setTotal(list.length); setPages(1);
    } finally { setLoading(false); }
  }, [filter, search, sort, page]);

  useEffect(() => { setPage(1); load(true); }, [filter, search, sort]);
  useEffect(() => { if (page > 1) load(false); }, [page]);

  const set = (key, val) => {
    const p = new URLSearchParams(params);
    if (val) p.set(key, val); else p.delete(key);
    setParams(p); setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero header */}
      <div className="bg-gradient-to-br from-emerald-900 to-teal-900 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-3">Adopt · Rescue · Love</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Find Your Perfect<br /><span className="text-emerald-300">Companion 🐾</span></h1>
          <p className="text-emerald-100/70 mb-8 max-w-md mx-auto text-sm">Every pet here is waiting for a loving forever home.</p>
          {/* Search bar */}
          <div className="relative max-w-lg mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input type="text" placeholder="Search by name or breed…" value={search}
              onChange={e => set("search", e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-0 bg-white shadow-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40" />
            {search && (
              <button onClick={() => set("search", "")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={15} /></button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(({ label, emoji }) => (
              <button key={label} onClick={() => set("type", label === "All" ? "" : label)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all
                  ${filter === label ? "bg-emerald-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-300"}`}>
                <span>{emoji}</span>{label}
              </button>
            ))}
          </div>
          <select value={sort} onChange={e => set("sort", e.target.value)}
            className="ml-auto px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 cursor-pointer">
            <option value="distance">📍 Nearest first</option>
            <option value="age">🎂 Youngest first</option>
          </select>
          <p className="text-sm text-slate-400 w-full sm:w-auto sm:ml-0">
            <span className="font-semibold text-slate-700">{total}</span> pet{total !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Grid */}
        {loading && pets.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array(9).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : pets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
            <span className="text-6xl">🐾</span>
            <h3 className="text-xl font-bold text-slate-700">No pets found</h3>
            <p className="text-slate-400 text-sm max-w-xs">Try adjusting your filters or search terms.</p>
            <button onClick={() => setParams({})} className="btn-primary mt-2">Clear Filters</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {pets.map((pet, i) => <PetCard key={pet._id || pet.id} pet={pet} index={i % 9} />)}
            </div>
            {page < pages && (
              <div className="mt-12 flex justify-center">
                <button onClick={() => setPage(p => p + 1)} disabled={loading}
                  className="btn-primary px-8 py-3 text-base">
                  {loading ? "Loading…" : "Load More Pets"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Pets;
