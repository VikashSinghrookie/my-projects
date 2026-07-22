import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById, addToCart } from "../api";
import { useAuth } from "../context/AuthContext";
import { Star, ShoppingCart, ArrowLeft, Plus, Minus } from "lucide-react";
import { PRODUCTS } from "../data/staticData";

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated, refreshCart } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetchProductById(id).then(({ data }) => {
      if (data?.success) setProduct(data.product);
      else setProduct(PRODUCTS.find(p => String(p.id) === String(id)) ?? null);
    }).catch(() => setProduct(PRODUCTS.find(p => String(p.id) === String(id)) ?? null))
    .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    if (!isAuthenticated) { window.location.href = "/login"; return; }
    setAdding(true);
    try {
      await addToCart({ productId: product._id || product.id, qty });
      refreshCart(); setAdded(true); setTimeout(() => setAdded(false), 2000);
    } catch {}
    setAdding(false);
  };

  if (loading) return <div className="page-wrapper animate-pulse"><div className="h-80 bg-slate-200 rounded-3xl" /></div>;
  if (!product) return <div className="page-wrapper text-center py-20"><p className="text-slate-500">Product not found.</p><Link to="/products" className="btn-primary mt-4">Back to Products</Link></div>;

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="page-wrapper max-w-4xl mx-auto">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 mb-6 transition"><ArrowLeft size={15} />All Products</Link>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative rounded-3xl overflow-hidden shadow-xl bg-slate-50">
          <img src={product.image} alt={product.name} className="w-full h-80 object-cover" />
          {discount && <span className="absolute top-3 right-3 badge bg-red-500 text-white">{discount}% OFF</span>}
        </div>
        <div>
          {product.badge && <span className="badge bg-emerald-100 text-emerald-700 mb-3 inline-block">{product.badge}</span>}
          <h1 className="text-2xl font-black text-slate-900 mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-amber-400">{[1,2,3,4,5].map(s => <Star key={s} size={13} fill={s <= Math.round(product.rating) ? "currentColor" : "none"} />)}</div>
            <span className="text-sm font-semibold text-slate-600">{product.rating}</span>
            <span className="text-xs text-slate-400">({product.reviews || 0} reviews)</span>
          </div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-black text-slate-900">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && <span className="text-lg text-slate-400 line-through">₹{product.originalPrice.toLocaleString()}</span>}
          </div>
          {product.description && <p className="text-sm text-slate-600 leading-relaxed mb-6">{product.description}</p>}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2.5 hover:bg-slate-50 transition text-slate-600"><Minus size={13} /></button>
              <span className="px-4 text-sm font-bold text-slate-800">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-2.5 hover:bg-slate-50 transition text-slate-600"><Plus size={13} /></button>
            </div>
          </div>
          <button onClick={handleAdd} disabled={adding}
            className={`btn-primary w-full justify-center py-3.5 text-sm ${added ? "!bg-emerald-500" : ""}`}>
            <ShoppingCart size={16} />
            {added ? "Added to Cart ✓" : adding ? "Adding…" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
