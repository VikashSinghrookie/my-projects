import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchStoreById, fetchProducts } from "../api";
import { MapPin, Star, ArrowLeft, Phone, Clock, Package } from "lucide-react";
import { STORES } from "../data/staticData";

const StoreDetails = () => {
  const { id } = useParams();
  const [store,    setStore]    = useState(null);
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    // Try live API first, fallback to static data
    fetchStoreById(id)
      .then(({ data }) => {
        if (data?.success) {
          setStore(data.store);
        } else {
          setStore(STORES.find(s => String(s.id) === String(id)) ?? null);
        }
      })
      .catch(() => setStore(STORES.find(s => String(s.id) === String(id)) ?? null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="page-wrapper max-w-3xl mx-auto animate-pulse">
      <div className="h-52 bg-slate-200 rounded-3xl mb-6" />
      <div className="h-8 bg-slate-200 rounded-xl w-1/2 mb-3" />
      <div className="h-4 bg-slate-100 rounded-xl w-1/3" />
    </div>
  );

  if (!store) return (
    <div className="page-wrapper text-center py-20">
      <p className="text-slate-500 mb-4">Store not found.</p>
      <Link to="/all-stores" className="btn-primary">All Stores</Link>
    </div>
  );

  return (
    <div className="page-wrapper max-w-4xl mx-auto">
      <Link to="/all-stores" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 mb-6 transition">
        <ArrowLeft size={15} /> All Stores
      </Link>

      {/* Banner */}
      <div className="card overflow-hidden mb-8">
        <div className="h-52 bg-gradient-to-br from-emerald-700 to-teal-600 relative flex items-end p-6">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=40')] bg-cover bg-center opacity-20" />
          <div className="relative">
            <h1 className="text-3xl font-black text-white">{store.name}</h1>
            <p className="text-emerald-200 flex items-center gap-1.5 mt-1 text-sm">
              <MapPin size={13} />{store.location ?? store.address ?? "—"}
            </p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <div className="flex items-center gap-1.5 text-amber-400">
              <Star size={15} fill="currentColor" />
              <span className="font-black text-slate-800 text-base">{store.rating ?? "—"}</span>
              <span className="text-sm text-slate-400">({store.reviews ?? 0} reviews)</span>
            </div>
            {store.distance != null && (
              <span className="text-sm text-slate-500 flex items-center gap-1"><MapPin size={12} />{store.distance} km away</span>
            )}
            {store.phone && (
              <span className="text-sm text-slate-500 flex items-center gap-1"><Phone size={12} />{store.phone}</span>
            )}
            {store.hours && (
              <span className="text-sm text-slate-500 flex items-center gap-1"><Clock size={12} />{store.hours}</span>
            )}
            <span className={`badge ${store.isOpen ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
              {store.isOpen ? "Open Now" : "Closed"}
            </span>
          </div>

          {store.description && (
            <p className="text-slate-600 text-sm leading-relaxed mb-5">{store.description}</p>
          )}

          {/* Services */}
          {store.services?.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Services</p>
              <div className="flex flex-wrap gap-2">
                {store.services.map((s, i) => (
                  <span key={i} className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl">
                    <span>{s.icon}</span>{s.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {store.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {store.tags.map(t => (
                <span key={t} className="badge bg-emerald-50 text-emerald-700 border border-emerald-100">{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="card p-5 flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="font-bold text-slate-800">Interested in this store?</p>
          <p className="text-sm text-slate-500 mt-0.5">Browse their products or get in touch directly.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/products" className="btn-primary">Browse Products</Link>
          {store.phone && (
            <a href={`tel:${store.phone}`} className="btn-outline">Call Store</a>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreDetails;
