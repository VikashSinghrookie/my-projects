import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  fetchMyStore, fetchMyProducts, fetchMyPets,
  deleteProduct, deletePet, createProduct, createPet
} from "../api";
import { useAuth } from "../context/AuthContext";
import { Plus, Trash2, Package, PawPrint, CheckCircle } from "lucide-react";

/* ─── My Store ─────────────────────────────────────────────────────────────── */
export const MyStore = () => {
  const { user } = useAuth();
  const [store,    setStore]    = useState(null);
  const [products, setProducts] = useState([]);
  const [pets,     setPets]     = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([fetchMyStore(), fetchMyProducts(), fetchMyPets()])
      .then(([s, p, pe]) => {
        if (s.data?.success)  setStore(s.data.store);
        if (p.data?.success)  setProducts(p.data.products);
        if (pe.data?.success) setPets(pe.data.pets);
      }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try { await deleteProduct(id); setProducts(p => p.filter(x => x._id !== id)); } catch {}
  };
  const handleDeletePet = async (id) => {
    if (!window.confirm("Remove this pet?")) return;
    try { await deletePet(id); setPets(p => p.filter(x => x._id !== id)); } catch {}
  };

  if (loading) return (
    <div className="page-wrapper animate-pulse space-y-4">
      {[1,2,3].map(i => <div key={i} className="h-16 bg-slate-200 rounded-2xl" />)}
    </div>
  );

  const Th = ({ children }) => (
    <th className="text-left text-[10px] font-black uppercase tracking-widest text-slate-400 px-5 py-3">{children}</th>
  );

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="card p-6 mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="section-title">{store?.name ?? "My Store"}</h1>
          <p className="text-slate-500 text-sm mt-0.5">{store?.location ?? ""}</p>
          {store && (
            <div className="flex items-center gap-2 mt-2">
              <span className={`badge text-[10px] ${store.isOpen ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                {store.isOpen ? "Open" : "Closed"}
              </span>
              {store.isApproved
                ? <span className="badge text-[10px] bg-emerald-100 text-emerald-700">✓ Approved</span>
                : <span className="badge text-[10px] bg-amber-100 text-amber-700">Pending approval</span>
              }
            </div>
          )}
        </div>
        <Link to="/add-product" className="btn-primary"><Plus size={15} /> Add Listing</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Listings", value: products.length + pets.length, icon: "📦" },
          { label: "Products",       value: products.length,                icon: "🛍️" },
          { label: "Pets",           value: pets.length,                    icon: "🐾" },
        ].map(s => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className="text-xl font-black text-slate-900">{s.value}</p>
              <p className="text-[11px] text-slate-400 font-semibold">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Products table */}
      {products.length > 0 && (
        <div className="card overflow-hidden mb-6">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2">
            <Package size={15} className="text-slate-400" />
            <span className="text-sm font-bold text-slate-700">Products ({products.length})</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr><Th>Name</Th><Th>Category</Th><Th>Price</Th><Th>Stock</Th><Th>Status</Th><Th></Th></tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id} className="border-t border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-slate-700 max-w-[200px] truncate">{p.name}</td>
                    <td className="px-5 py-3.5"><span className="badge bg-slate-100 text-slate-600">{p.category}</span></td>
                    <td className="px-5 py-3.5 font-bold text-slate-800">₹{p.price.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-slate-500">{p.stock}</td>
                    <td className="px-5 py-3.5">
                      <span className={`badge ${p.isActive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"}`}>
                        {p.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => handleDeleteProduct(p._id)} className="text-slate-300 hover:text-red-400 transition">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pets table */}
      {pets.length > 0 && (
        <div className="card overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2">
            <PawPrint size={15} className="text-slate-400" />
            <span className="text-sm font-bold text-slate-700">Pet Listings ({pets.length})</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr><Th>Name</Th><Th>Breed</Th><Th>Type</Th><Th>Age</Th><Th>Available</Th><Th></Th></tr>
              </thead>
              <tbody>
                {pets.map(p => (
                  <tr key={p._id} className="border-t border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-slate-700">{p.name}</td>
                    <td className="px-5 py-3.5 text-slate-500">{p.breed}</td>
                    <td className="px-5 py-3.5"><span className="badge bg-slate-100 text-slate-600">{p.type}</span></td>
                    <td className="px-5 py-3.5 text-slate-500">{p.age}</td>
                    <td className="px-5 py-3.5">
                      <span className={`badge ${p.isAvailable ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {p.isAvailable ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => handleDeletePet(p._id)} className="text-slate-300 hover:text-red-400 transition">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {products.length === 0 && pets.length === 0 && (
        <div className="text-center py-16 card">
          <span className="text-5xl block mb-4">📦</span>
          <p className="text-slate-600 font-semibold mb-4">No listings yet</p>
          <Link to="/add-product" className="btn-primary">Add Your First Listing</Link>
        </div>
      )}
    </div>
  );
};

/* ─── Add Product / Pet ─────────────────────────────────────────────────────── */
const AddProduct = () => {
  const [type,    setType]    = useState("product");
  const [form,    setForm]    = useState({ name: "", price: "", stock: "", desc: "", category: "", breed: "", age: "", gender: "Male", location: "" });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = key => e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors({}); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.price)       e.price = "Price is required";
    if (type === "product" && !form.stock) e.stock = "Stock is required";
    return e;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      if (type === "product") {
        await createProduct({
          name:        form.name,
          price:       Number(form.price),
          stock:       Number(form.stock),
          description: form.desc,
          category:    form.category || "other",
          image:       "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300&h=300&fit=crop",
        });
      } else {
        await createPet({
          name:        form.name,
          breed:       form.breed || "Mixed",
          type:        form.category || "Dog",
          age:         form.age || "Unknown",
          gender:      form.gender,
          description: form.desc,
          location:    form.location,
          distance:    0,
          image:       "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
        });
      }
      setSuccess(true);
      setForm({ name: "", price: "", stock: "", desc: "", category: "", breed: "", age: "", gender: "Male", location: "" });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setErrors({ api: err?.response?.data?.message ?? "Error creating listing." });
    }
    setLoading(false);
  };

  return (
    <div className="page-wrapper max-w-lg mx-auto">
      <h1 className="section-title mb-8">Add Listing</h1>

      {/* Type toggle */}
      <div className="flex gap-2 mb-6 p-1 bg-slate-100 rounded-2xl">
        {[["product","🛍️ Product"],["pet","🐾 Pet"]].map(([t, label]) => (
          <button key={t} onClick={() => setType(t)}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all
              ${type === t ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {label}
          </button>
        ))}
      </div>

      {success && (
        <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
          <CheckCircle size={15} /> {type === "product" ? "Product" : "Pet"} added successfully!{" "}
          <Link to="/my-store" className="underline font-bold">View in store</Link>
        </div>
      )}

      <div className="card p-7">
        {errors.api && <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">{errors.api}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {type === "product" ? "Product Name" : "Pet Name"} *
            </label>
            <input type="text" value={form.name} onChange={set("name")}
              placeholder={type === "product" ? "e.g. Grain-free Dog Kibble" : "e.g. Golden Retriever Puppy"}
              className={`input ${errors.name ? "border-red-300 bg-red-50" : ""}`} />
            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Price + Stock/Age row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Price (₹) *</label>
              <input type="number" min="0" value={form.price} onChange={set("price")} placeholder="0"
                className={`input ${errors.price ? "border-red-300" : ""}`} />
              {errors.price && <p className="text-xs text-red-500">{errors.price}</p>}
            </div>
            {type === "product" ? (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock Qty *</label>
                <input type="number" min="0" value={form.stock} onChange={set("stock")} placeholder="0"
                  className={`input ${errors.stock ? "border-red-300" : ""}`} />
                {errors.stock && <p className="text-xs text-red-500">{errors.stock}</p>}
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Age</label>
                <input type="text" value={form.age} onChange={set("age")} placeholder="e.g. 2 yrs" className="input" />
              </div>
            )}
          </div>

          {/* Category / Species */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {type === "product" ? "Category" : "Species"}
            </label>
            <select value={form.category} onChange={set("category")} className="input bg-white cursor-pointer">
              <option value="">Select…</option>
              {type === "product"
                ? [["food","Food & Treats"],["toys","Toys"],["accessories","Accessories"],["grooming","Grooming"],["health","Health"],["beds","Beds"],["clothes","Clothes"]]
                    .map(([v,l]) => <option key={v} value={v}>{l}</option>)
                : [["Dog","Dog"],["Cat","Cat"],["Bird","Bird"],["Other","Other"]]
                    .map(([v,l]) => <option key={v} value={v}>{l}</option>)
              }
            </select>
          </div>

          {/* Pet-specific: breed + location */}
          {type === "pet" && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Breed</label>
                <input type="text" value={form.breed} onChange={set("breed")} placeholder="e.g. Labrador" className="input" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</label>
                <input type="text" value={form.location} onChange={set("location")} placeholder="e.g. Rajpur Road, Dehradun" className="input" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Gender</label>
                <select value={form.gender} onChange={set("gender")} className="input bg-white cursor-pointer">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </>
          )}

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Description</label>
            <textarea value={form.desc} onChange={set("desc")} rows={3}
              placeholder="Short description…"
              className="input resize-none" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary justify-center py-3 mt-1">
            {loading ? "Adding…" : `Add ${type === "product" ? "Product" : "Pet"} →`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
