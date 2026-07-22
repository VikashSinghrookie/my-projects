// PetDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPetById } from "../api";
import { addToCart } from "../api";
import { MapPin, Heart, Share2, ArrowLeft, CheckCircle } from "lucide-react";
import { PETS } from "../data/staticData";

const PetDetails = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPetById(id).then(({ data }) => {
      if (data?.success) setPet(data.pet);
      else setPet(PETS.find(p => String(p.id) === String(id)) ?? null);
    }).catch(() => setPet(PETS.find(p => String(p.id) === String(id)) ?? null))
    .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-wrapper animate-pulse"><div className="h-80 bg-slate-200 rounded-3xl" /></div>;
  if (!pet) return <div className="page-wrapper text-center py-20"><p className="text-slate-500">Pet not found.</p><Link to="/pet" className="btn-primary mt-4">Back to Pets</Link></div>;

  return (
    <div className="page-wrapper max-w-4xl mx-auto">
      <Link to="/pet" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 mb-6 transition"><ArrowLeft size={15} />All Pets</Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-3xl overflow-hidden shadow-xl">
          <img src={pet.image} alt={pet.name} className="w-full h-80 object-cover" />
        </div>
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              {pet.tag && <span className="badge bg-emerald-100 text-emerald-700 mb-2 inline-block">{pet.tag}</span>}
              <h1 className="text-3xl font-black text-slate-900">{pet.name}</h1>
              <p className="text-slate-500 mt-1">{pet.breed}</p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-400 hover:border-red-200 transition"><Heart size={16} /></button>
              <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-600 transition"><Share2 size={16} /></button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              ["Type",   pet.type],
              ["Age",    pet.age + " old"],
              ["Gender", pet.gender ?? "Male"],
              ["Distance", (pet.distance ?? "—") + " km"],
            ].map(([k, v]) => (
              <div key={k} className="bg-slate-50 rounded-2xl p-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{k}</p>
                <p className="text-sm font-bold text-slate-800 mt-0.5">{v}</p>
              </div>
            ))}
          </div>
          {pet.description && <p className="text-sm text-slate-600 leading-relaxed mb-6">{pet.description}</p>}
          <div className="flex gap-3">
            <button className="btn-primary flex-1 justify-center py-3">Adopt {pet.name}</button>
            <button className="btn-outline px-4">Contact</button>
          </div>
          {pet.location && (
            <p className="flex items-center gap-1.5 text-xs text-slate-400 mt-4"><MapPin size={12} />{pet.location}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PetDetails;
