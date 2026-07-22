// AllStores.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchStores } from "../api";
import { MapPin, Star } from "lucide-react";
import { STORES as FALLBACK } from "../data/staticData";

const AllStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStores().then(({ data }) => {
      if (data?.success && data.stores.length > 0) setStores(data.stores);
      else setStores(FALLBACK);
    }).catch(() => setStores(FALLBACK)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-wrapper">
      <h1 className="section-title mb-2">All Stores</h1>
      <p className="text-slate-500 text-sm mb-8">Trusted local pet stores near you</p>
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-28 bg-slate-200 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stores.map(s => (
            <Link key={s._id || s.id} to={`/store/${s._id || s.id}`} className="card p-5 hover:-translate-y-0.5 group transition-all">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-105 transition-transform">🏪</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-800 truncate">{s.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin size={10} />{s.location}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1 text-amber-400"><Star size={10} fill="currentColor" /><span className="text-xs font-bold text-slate-600">{s.rating}</span></div>
                    <span className="text-[10px] text-slate-400">{s.reviews} reviews</span>
                    <span className={`text-[10px] font-bold ${s.isOpen ? "text-emerald-600" : "text-slate-400"}`}>{s.isOpen ? "Open" : "Closed"}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllStores;
