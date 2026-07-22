import React, { useState, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api";
import { useAuth } from "../context/AuthContext";
import { addToCart } from "../api";
import { Star, Search, ShoppingCart, X } from "lucide-react";
import { PRODUCTS as FALLBACK, categories } from "../data/staticData";

const SkeletonCard = () => (
  <div className="rounded-2xl bg-white border border-slate-100 shadow-sm animate-pulse overflow-hidden">
    <div className="h-48 bg-slate-200" />
    <div className="p-4 space-y-2.5">
      <div className="h-4 bg-slate-200 rounded-full w-3/4" />
      <div className="h-3 bg-slate-100 rounded-full w-1/2" />
      <div className="h-8 bg-slate-100 rounded-xl w-full mt-2" />
    </div>
  </div>
);

const ProductCard = ({ product, onAddCart }) => {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="group card overflow-hidden hover:-translate-y-1 transition-all duration-300">
      <Link to={`/products/${product._id || product.id}`} className="block">
        <div className="relative h-48 overflow-hidden bg-slate-50">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          {product.badge && (
            <span className="absolute top-2 left-2 badge bg-emerald-600 text-white">{product.badge}</span>
          )}
          {discount && (
            <span className="absolute top-2 right-2 badge bg-red-500 text-white">{discount}% OFF</span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/products/${product._id || product.id}`}>
          <h3 className="font-semibold text-slate-800 text-sm leading-snug hover:text-emerald-700 transition-colors line-clamp-2">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="flex items-center gap-0.5 text-amber-400">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={10} fill={s <= Math.round(product.rating) ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-[11px] text-slate-400">({product.reviews || 0})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-base font-black text-slate-900">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through ml-1.5">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button onClick={() => onAddCart(product)}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-semibold rounded-xl transition-all duration-200 active:scale-[0.96]">
            <ShoppingCart size={13} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

const SORT_OPTIONS = [
  { value: "rating",     label: "⭐ Top Rated" },
  { value: "price_asc",  label: "💰 Price: Low → High" },
  { value: "price_desc", label: "💸 Price: High → Low" },
];

const Products = () => {
  const [params, setParams] = useSearchParams();
  const { isAuthenticated, refreshCart } = useAuth();
  const [products, setProducts] = useState([]);
  const [total, setTotal]       = useState(0);
  const [pages, setPages]       = useState(1);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(1);
  const [adding, setAdding]     = useState(null);

  const category = params.get("category") || "all";
  const search   = params.get("search") || "";
  const sort     = params.get("sort") || "rating";

  const load = useCallback(async (reset = false) => {
    setLoading(true);
    try {
      const { data } = await fetchProducts({ category: category === "all" ? undefined : category, search, sort, page: reset ? 1 : page, limit: 12 });
      if (data?.success) {
        setProducts(prev => reset ? data.products : [...prev, ...data.products]);
        setTotal(data.total); setPages(data.pages);
      }
    } catch {
      let list = FALLBACK;
      if (category !== "all") list = list.filter(p => p.category === category);
      if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
      setProducts(reset ? list : [...products, ...list]);
      setTotal(list.length); setPages(1);
    } finally { setLoading(false); }
  }, [category, search, sort, page]);

  useEffect(() => { setPage(1); load(true); }, [category, search, sort]);
  useEffect(() => { if (page > 1) load(false); }, [page]);

  const set = (key, val) => {
    const p = new URLSearchParams(params);
    if (val && val !== "all") p.set(key, val); else p.delete(key);
    setParams(p); setPage(1);
  };

  const handleAddCart = async (product) => {
    if (!isAuthenticated) { window.location.href = "/login"; return; }
    setAdding(product._id || product.id);
    try {
      await addToCart({ productId: product._id || product.id, qty: 1 });
      refreshCart();
    } catch {}
    setAdding(null);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-black text-slate-900 mb-1">Shop Products</h1>
          <p className="text-slate-500 text-sm">Premium pet supplies from verified stores near you</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="card p-5 sticky top-24">
            <h3 className="text-sm font-bold text-slate-800 mb-4">Categories</h3>
            <div className="space-y-1">
              {[{ id: "all", label: "All Products", icon: "🛍️" }, ...categories].map(cat => (
                <button key={cat.id} onClick={() => set("category", cat.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all
                    ${category === cat.id ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
                  <span className="text-base">{cat.icon}</span>{cat.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Search + sort bar */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input type="text" placeholder="Search products…" value={search}
                onChange={e => set("search", e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition" />
              {search && <button onClick={() => set("search", "")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select value={sort} onChange={e => set("sort", e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 cursor-pointer">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <p className="text-sm text-slate-400"><span className="font-semibold text-slate-700">{total}</span> products</p>
          </div>

          {loading && products.length === 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array(12).fill(0).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <span className="text-5xl block mb-4">📦</span>
              <h3 className="text-xl font-bold text-slate-700 mb-2">No products found</h3>
              <button onClick={() => setParams({})} className="btn-primary mt-4">Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map(p => <ProductCard key={p._id || p.id} product={p} onAddCart={handleAddCart} />)}
              </div>
              {page < pages && (
                <div className="mt-10 flex justify-center">
                  <button onClick={() => setPage(p => p + 1)} disabled={loading} className="btn-primary px-8 py-3">
                    {loading ? "Loading…" : "Load More"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
