import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star, ShoppingBag, ChevronRight } from "lucide-react";
import Footer from "../components/layout/Footer";
import { PETS, PRODUCTS, STORES, BLOGS, STEPS, categories } from "../data/staticData";
import { fetchPets } from "../api";


/* ─── Hero ───────────────────────────────────────────────────────────────── */
const Hero = () => {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900">
      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1600&q=60')] bg-cover bg-center opacity-10" />
      </div>

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            47 new pets added this week
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6 text-balance">
            Find Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-300">
              Perfect Pet
            </span>
          </h1>
          <p className="text-emerald-100/70 text-lg leading-relaxed mb-10 max-w-md">
            Adopt from shelters near you. Shop premium pet products. Connect with trusted local stores — all in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/pet" className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-2xl shadow-lg shadow-emerald-900/30 hover:shadow-xl transition-all active:scale-[0.97]">
              Adopt a Pet <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all">
              Shop Products
            </Link>
          </div>
          <div className="flex items-center gap-6 mt-10">
            {[["2,400+", "Pets Adopted"], ["350+", "Partner Stores"], ["4.9★", "App Rating"]].map(([val, label]) => (
              <div key={label}>
                <p className="text-xl font-black text-white">{val}</p>
                <p className="text-xs text-emerald-300/70 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Pet cards */}
        <div className="hidden lg:grid grid-cols-2 gap-4">
          {PETS.slice(0, 4).map((pet, i) => (
            <Link key={pet.id} to={`/pet/${pet.id}`}
              className={`group block rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${i === 1 || i === 2 ? "mt-6" : ""}`}>
              <div className="relative h-44">
                <img src={pet.image} alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
                  <p className="text-white font-bold text-sm">{pet.name}</p>
                  <p className="text-white/70 text-xs">{pet.breed}</p>
                </div>
                {pet.tag && (
                  <span className="absolute top-2 right-2 bg-emerald-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm">{pet.tag}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Categories ─────────────────────────────────────────────────────────── */
const Categories = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Shop by Category</p>
          <h2 className="text-2xl font-black text-slate-900">Everything Your Pet Needs</h2>
        </div>
        <Link to="/products" className="text-sm font-semibold text-emerald-600 hover:underline hidden sm:flex items-center gap-1">View all <ChevronRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {categories.map(cat => (
          <Link key={cat.id} to={`/products?category=${cat.id}`}
            className={`group flex flex-col items-center gap-2.5 p-4 rounded-2xl border bg-gradient-to-br ${cat.color} ${cat.border} hover:shadow-md transition-all duration-200 hover:-translate-y-0.5`}>
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
            <span className={`text-xs font-bold ${cat.text}`}>{cat.label}</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Featured Pets ──────────────────────────────────────────────────────── */
// const FeaturedPets = () => (
//   <section className="py-16 bg-white">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex items-end justify-between mb-8">
//         <div>
//           <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Ready to Adopt</p>
//           <h2 className="text-2xl font-black text-slate-900">Pets Near You</h2>
//         </div>
//         <Link to="/pet" className="text-sm font-semibold text-emerald-600 hover:underline flex items-center gap-1">See all <ChevronRight size={14} /></Link>
//       </div>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger">
//         {PETS.slice(0, 6).map(pet => (
//           <Link key={pet.id} to={`/pet/${pet.id}`} className="group block animate-fadeUp">
//             <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1 bg-white">
//               <div className="relative h-52">
//                 <img src={pet.image} alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
//                 {pet.tag && (
//                   <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-full">{pet.tag}</span>
//                 )}
//                 <span className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-full font-medium">
//                   <MapPin size={10} /> {pet.distance} km
//                 </span>
//                 <div className="absolute bottom-0 left-0 right-0 px-4 pb-3">
//                   <h3 className="text-white font-bold text-base">{pet.name}</h3>
//                   <p className="text-white/70 text-xs">{pet.breed}</p>
//                 </div>
//               </div>
//               <div className="flex items-center justify-between px-4 py-3">
//                 <div className="flex items-center gap-2">
//                   <span className="badge bg-slate-100 text-slate-600">{pet.type}</span>
//                   <span className="text-xs text-slate-400">{pet.age} old</span>
//                 </div>
//                 <span className="text-xs font-bold text-emerald-600">Adopt →</span>
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   </section>
// );


const FeaturedPets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPets = async () => {
      try {
        setLoading(true);

        const { data } = await fetchPets({
          limit: 6,         // same as slice(0,6)
          sort: "latest",   // optional (depends on backend)
        });

        // handle multiple possible backend formats
        const petData = data?.pets || data?.data || data || [];
        setPets(petData);
      } catch (err) {
        setError(
          err?.response?.data?.message ||
          err?.message ||
          "Failed to load pets"
        );
      } finally {
        setLoading(false);
      }
    };

    loadPets();
  }, []);

  // ⏳ Loading UI
  if (loading) {
    return (
      <section className="py-16 bg-white text-center">
        <p className="text-slate-500">Loading pets...</p>
      </section>
    );
  }

  // ❌ Error UI
  if (error) {
    return (
      <section className="py-16 bg-white text-center">
        <p className="text-red-500">{error}</p>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">
              Ready to Adopt
            </p>
            <h2 className="text-2xl font-black text-slate-900">
              Pets Near You
            </h2>
          </div>

          <Link
            to="/pet"
            className="text-sm font-semibold text-emerald-600 hover:underline flex items-center gap-1"
          >
            See all <ChevronRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        {pets.length === 0 ? (
          <div className="text-center text-slate-500 py-10">
            No pets available right now 🐾
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pets.map((pet) => {
              // 🔥 Safe fallback mapping (VERY IMPORTANT)
              const image =
                pet.image ||
                pet.images?.[0] ||
                "https://via.placeholder.com/400x300?text=Pet";

              const name = pet.name || "Unknown";
              const breed = pet.breed || "Not specified";
              const type = pet.type || "Pet";
              const age = pet.age || "N/A";
              const location = pet.location || "Nearby";

              return (
                <Link
                  key={pet._id || pet.id}
                  to={`/pet/${pet._id || pet.id}`}
                  className="group block animate-fadeUp"
                >
                  <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1 bg-white">

                    {/* Image */}
                    <div className="relative h-52">
                      <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                      {/* Tag */}
                      {pet.tag && (
                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-full">
                          {pet.tag}
                        </span>
                      )}

                      {/* Location */}
                      <span className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-full font-medium">
                        <MapPin size={10} /> {location}
                      </span>

                      {/* Name */}
                      <div className="absolute bottom-0 left-0 right-0 px-4 pb-3">
                        <h3 className="text-white font-bold text-base">
                          {name}
                        </h3>
                        <p className="text-white/70 text-xs">
                          {breed}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="badge bg-slate-100 text-slate-600">
                          {type}
                        </span>
                        <span className="text-xs text-slate-400">
                          {age} old
                        </span>
                      </div>

                      <span className="text-xs font-bold text-emerald-600">
                        Adopt →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};


/* ─── Featured Products ──────────────────────────────────────────────────── */
const FeaturedProducts = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Top Picks</p>
          <h2 className="text-2xl font-black text-slate-900">Featured Products</h2>
        </div>
        <Link to="/products" className="text-sm font-semibold text-emerald-600 hover:underline flex items-center gap-1">View all <ChevronRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
        {PRODUCTS.slice(0, 4).map(p => (
          <Link key={p.id} to={`/products/${p.id}`} className="group block animate-fadeUp card p-0 overflow-hidden">
            <div className="relative h-44 overflow-hidden bg-slate-100">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-3.5">
              <p className="text-sm font-semibold text-slate-800 truncate">{p.name}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-base font-black text-emerald-600">₹{p.price.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-amber-400">
                  <Star size={11} fill="currentColor" />
                  <span className="text-xs font-semibold text-slate-500">{p.rating}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Adoption Steps ─────────────────────────────────────────────────────── */
const AdoptionSteps = () => (
  <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">How It Works</p>
      <h2 className="text-3xl font-black text-slate-900 mb-12">Adopt in 4 Simple Steps</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {STEPS.map((s, i) => (
          <div key={s.step} className="flex flex-col items-center gap-3 text-center">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-white border border-emerald-100 shadow-md flex items-center justify-center text-2xl">
                {s.icon}
              </div>
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-600 text-white text-[10px] font-black flex items-center justify-center">{s.step}</span>
            </div>
            <h3 className="text-sm font-bold text-slate-800">{s.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
            {i < STEPS.length - 1 && (
              <div className="hidden md:block absolute right-0 top-8 w-8 border-t-2 border-dashed border-emerald-200" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Store Section ──────────────────────────────────────────────────────── */
const StoreSection = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Near You</p>
          <h2 className="text-2xl font-black text-slate-900">Top-Rated Stores</h2>
        </div>
        <Link to="/all-stores" className="text-sm font-semibold text-emerald-600 hover:underline flex items-center gap-1">See all <ChevronRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {STORES.slice(0, 6).map(store => (
          <Link key={store.id} to={`/store/${store.id}`} className="group block card p-4 hover:-translate-y-0.5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-105 transition-transform">🏪</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 text-sm truncate">{store.name}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin size={10} />{store.location}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star size={10} fill="currentColor" />
                    <span className="text-xs font-bold text-slate-600">{store.rating}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{store.reviews} reviews</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">{store.distance} km</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Blog Section ───────────────────────────────────────────────────────── */
const BlogSection = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Pet Tips & Stories</p>
          <h2 className="text-2xl font-black text-slate-900">From Our Blog</h2>
        </div>
        <Link to="/blog" className="text-sm font-semibold text-emerald-600 hover:underline flex items-center gap-1">View all <ChevronRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BLOGS.slice(0, 3).map(b => (
          <Link key={b.id} to={`/blog/${b.id}`} className="group block card overflow-hidden hover:-translate-y-0.5">
            <div className="h-44 overflow-hidden">
              <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <span className="badge bg-emerald-100 text-emerald-700 mb-2 inline-block">{b.tag}</span>
              <h3 className="text-sm font-bold text-slate-800 leading-snug group-hover:text-emerald-700 transition-colors">{b.title}</h3>
              <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{b.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Promo Banner ───────────────────────────────────────────────────────── */
const PromoBanner = () => (
  <section className="py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="relative">
          <p className="text-emerald-100 text-sm font-bold uppercase tracking-widest mb-1">Limited Time Offer</p>
          <h2 className="text-3xl font-black text-white">Get 30% Off Pet Food</h2>
          <p className="text-emerald-100 mt-2">Use code <span className="font-black text-white bg-white/20 px-2 py-0.5 rounded-lg">PETPAL30</span> at checkout</p>
        </div>
        <Link to="/products?category=food"
          className="relative flex-shrink-0 inline-flex items-center gap-2 bg-white text-emerald-700 font-bold px-7 py-3.5 rounded-2xl hover:shadow-lg hover:shadow-emerald-700/20 transition-all active:scale-[0.97]">
          <ShoppingBag size={16} /> Shop Now
        </Link>
      </div>
    </div>
  </section>
);

/* ─── Home Page ──────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <Hero />
      <Categories />
      <FeaturedPets />
      <FeaturedProducts />
      <AdoptionSteps />
      <StoreSection />
      <PromoBanner />
      <BlogSection />
      <Footer />
    </div>
  );
}
