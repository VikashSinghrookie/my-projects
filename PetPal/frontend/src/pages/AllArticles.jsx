// AllArticles.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { BLOGS } from "../data/staticData";

const TAG_COLORS = {
  Guide:    "bg-blue-100 text-blue-700",
  Breeds:   "bg-purple-100 text-purple-700",
  Health:   "bg-red-100 text-red-700",
  Training: "bg-amber-100 text-amber-700",
  Lifestyle:"bg-emerald-100 text-emerald-700",
  Food:     "bg-orange-100 text-orange-700",
  Grooming: "bg-pink-100 text-pink-700",
  Care:     "bg-teal-100 text-teal-700",
  Travel:   "bg-sky-100 text-sky-700",
};

const AllArticles = () => {
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("All");

  const tags = ["All", ...Array.from(new Set(BLOGS.map(b => b.tag)))];
  const filtered = BLOGS.filter(b => {
    const matchTag = tag === "All" || b.tag === tag;
    const matchSearch = !search || b.title.toLowerCase().includes(search.toLowerCase());
    return matchTag && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Tips · Stories · Guides</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Pet Blog 🐾</h1>
          <p className="text-slate-400 mb-8 text-sm">Expert advice, heartwarming stories, and everything in between.</p>
          <div className="relative max-w-md mx-auto">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input type="text" placeholder="Search articles…" value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-0 bg-white/10 text-white placeholder-slate-400 focus:outline-none focus:bg-white/20 transition text-sm" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tag filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map(t => (
            <button key={t} onClick={() => setTag(t)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                ${tag === t ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"}`}>
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl block mb-4">📝</span>
            <h3 className="text-xl font-bold text-slate-700">No articles found</h3>
            <button onClick={() => { setSearch(""); setTag("All"); }} className="btn-primary mt-4">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
            {filtered.map((b, i) => (
              <Link key={b.id} to={`/blog/${b.id}`} className="group block card overflow-hidden hover:-translate-y-1 animate-fadeUp" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="h-48 overflow-hidden">
                  <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className={`badge mb-2 inline-block ${TAG_COLORS[b.tag] ?? "bg-slate-100 text-slate-600"}`}>{b.tag}</span>
                  <h3 className="text-sm font-bold text-slate-800 leading-snug group-hover:text-emerald-700 transition-colors mb-2">{b.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{b.desc}</p>
                  <span className="text-xs font-bold text-emerald-600 mt-3 block group-hover:underline">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllArticles;
