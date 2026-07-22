import React, { useEffect, useState, useCallback } from "react";
import { adminGetPets, adminDeletePet, adminTogglePet,
         adminGetProducts, adminDeleteProduct, adminToggleProduct,
         adminGetStores, adminApproveStore, adminDeleteStore,
         adminGetOrders, adminUpdateOrderStatus } from "../../api";
import { Search, Trash2, Eye, EyeOff, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

/* ─── Shared Table Shell ─────────────────────────────────────────────────── */
const TableShell = ({ title, total, search, setSearch, loading, children, page, pages, setPage }) => (
  <div className="max-w-6xl mx-auto">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
      <div>
        <h1 className="text-2xl font-black text-white">{title}</h1>
        <p className="text-slate-500 text-sm mt-0.5">{total} total</p>
      </div>
      {setSearch !== undefined && (
        <div className="relative">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <input type="text" placeholder="Search…" value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition w-56" />
        </div>
      )}
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">{children}</div>
      {pages > 1 && (
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800">
          <p className="text-xs text-slate-500">Page {page} of {pages}</p>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-40 transition">
              <ChevronLeft size={14} />
            </button>
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
              className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-40 transition">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
);

const Th = ({ children }) => <th className="text-left text-[10px] font-black uppercase tracking-widest text-slate-500 px-5 py-3.5">{children}</th>;
const Skeleton = ({ cols }) => Array(8).fill(0).map((_, i) => (
  <tr key={i} className="border-t border-slate-800">
    {Array(cols).fill(0).map((__, j) => <td key={j} className="px-5 py-4"><div className="h-4 bg-slate-800 rounded animate-pulse" /></td>)}
  </tr>
));

/* ─── Admin Pets ─────────────────────────────────────────────────────────── */
export const AdminPets = () => {
  const [pets, setPets] = useState([]);
  const [total, setTotal] = useState(0); const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1); const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await adminGetPets({ page, limit: 15, search }); if (data?.success) { setPets(data.pets); setTotal(data.total); setPages(data.pages); } } catch {}
    setLoading(false);
  }, [page, search]);
  useEffect(() => { load(); }, [load]); useEffect(() => setPage(1), [search]);

  const toggle = async (id) => { try { const { data } = await adminTogglePet(id); if (data?.success) setPets(p => p.map(x => x._id === id ? data.pet : x)); } catch {} };
  const remove = async (id) => { try { await adminDeletePet(id); setPets(p => p.filter(x => x._id !== id)); setTotal(t => t - 1); } catch {} };

  return (
    <TableShell title="Pets" total={total} search={search} setSearch={setSearch} loading={loading} page={page} pages={pages} setPage={setPage}>
      <table className="w-full text-sm">
        <thead className="bg-slate-800/50"><tr><Th>Pet</Th><Th>Breed</Th><Th>Type</Th><Th>Owner</Th><Th>Available</Th><Th>Actions</Th></tr></thead>
        <tbody>
          {loading ? <Skeleton cols={6} /> : pets.length === 0 ? (
            <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">No pets found.</td></tr>
          ) : pets.map(pet => (
            <tr key={pet._id} className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <img src={pet.image || "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=60"} alt="" className="w-9 h-9 rounded-xl object-cover bg-slate-800 flex-shrink-0" />
                  <span className="font-semibold text-white">{pet.name}</span>
                </div>
              </td>
              <td className="px-5 py-3.5 text-slate-400">{pet.breed}</td>
              <td className="px-5 py-3.5"><span className="badge bg-slate-800 text-slate-400">{pet.type}</span></td>
              <td className="px-5 py-3.5 text-slate-400 text-xs">{pet.owner?.name ?? "—"}</td>
              <td className="px-5 py-3.5">
                <span className={`badge text-[10px] ${pet.isAvailable ? "bg-emerald-900/50 text-emerald-400" : "bg-slate-800 text-slate-500"}`}>
                  {pet.isAvailable ? "Yes" : "No"}
                </span>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <button onClick={() => toggle(pet._id)} className="text-slate-600 hover:text-emerald-400 transition" title="Toggle availability">
                    {pet.isAvailable ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => { if (window.confirm("Delete this pet?")) remove(pet._id); }} className="text-slate-600 hover:text-red-400 transition"><Trash2 size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableShell>
  );
};

/* ─── Admin Products ─────────────────────────────────────────────────────── */
export const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0); const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1); const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await adminGetProducts({ page, limit: 15, search }); if (data?.success) { setProducts(data.products); setTotal(data.total); setPages(data.pages); } } catch {}
    setLoading(false);
  }, [page, search]);
  useEffect(() => { load(); }, [load]); useEffect(() => setPage(1), [search]);

  const toggle = async (id) => { try { const { data } = await adminToggleProduct(id); if (data?.success) setProducts(p => p.map(x => x._id === id ? data.product : x)); } catch {} };
  const remove = async (id) => { try { await adminDeleteProduct(id); setProducts(p => p.filter(x => x._id !== id)); setTotal(t => t - 1); } catch {} };

  return (
    <TableShell title="Products" total={total} search={search} setSearch={setSearch} loading={loading} page={page} pages={pages} setPage={setPage}>
      <table className="w-full text-sm">
        <thead className="bg-slate-800/50"><tr><Th>Product</Th><Th>Category</Th><Th>Price</Th><Th>Stock</Th><Th>Owner</Th><Th>Active</Th><Th>Actions</Th></tr></thead>
        <tbody>
          {loading ? <Skeleton cols={7} /> : products.length === 0 ? (
            <tr><td colSpan={7} className="px-5 py-10 text-center text-slate-500">No products found.</td></tr>
          ) : products.map(p => (
            <tr key={p._id} className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <img src={p.image || ""} alt="" className="w-9 h-9 rounded-xl object-cover bg-slate-800 flex-shrink-0" />
                  <span className="font-semibold text-white max-w-[180px] truncate">{p.name}</span>
                </div>
              </td>
              <td className="px-5 py-3.5"><span className="badge bg-slate-800 text-slate-400">{p.category}</span></td>
              <td className="px-5 py-3.5 font-bold text-white">₹{p.price.toLocaleString()}</td>
              <td className="px-5 py-3.5 text-slate-400">{p.stock}</td>
              <td className="px-5 py-3.5 text-slate-400 text-xs">{p.owner?.name ?? "—"}</td>
              <td className="px-5 py-3.5">
                <span className={`badge text-[10px] ${p.isActive ? "bg-emerald-900/50 text-emerald-400" : "bg-slate-800 text-slate-500"}`}>
                  {p.isActive ? "Active" : "Off"}
                </span>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <button onClick={() => toggle(p._id)} className="text-slate-600 hover:text-emerald-400 transition" title="Toggle active">
                    {p.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => { if (window.confirm("Delete this product?")) remove(p._id); }} className="text-slate-600 hover:text-red-400 transition"><Trash2 size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableShell>
  );
};

/* ─── Admin Stores ───────────────────────────────────────────────────────── */
export const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminGetStores().then(({ data }) => { if (data?.success) setStores(data.stores); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const approve = async (id) => { try { const { data } = await adminApproveStore(id); if (data?.success) setStores(p => p.map(s => s._id === id ? data.store : s)); } catch {} };
  const remove  = async (id) => { try { await adminDeleteStore(id); setStores(p => p.filter(s => s._id !== id)); } catch {} };

  return (
    <TableShell title="Stores" total={stores.length}>
      <table className="w-full text-sm">
        <thead className="bg-slate-800/50"><tr><Th>Store</Th><Th>Location</Th><Th>Owner</Th><Th>Rating</Th><Th>Approved</Th><Th>Actions</Th></tr></thead>
        <tbody>
          {loading ? <Skeleton cols={6} /> : stores.length === 0 ? (
            <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">No stores yet.</td></tr>
          ) : stores.map(s => (
            <tr key={s._id} className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
              <td className="px-5 py-3.5 font-semibold text-white max-w-[160px] truncate">{s.name}</td>
              <td className="px-5 py-3.5 text-slate-400 text-xs">{s.location}</td>
              <td className="px-5 py-3.5 text-slate-400 text-xs">{s.owner?.name ?? "—"}</td>
              <td className="px-5 py-3.5 font-bold text-amber-400">{s.rating ? `★ ${s.rating}` : "—"}</td>
              <td className="px-5 py-3.5">
                {s.isApproved ? (
                  <span className="badge text-[10px] bg-emerald-900/50 text-emerald-400">Approved</span>
                ) : (
                  <button onClick={() => approve(s._id)} className="flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 border border-emerald-800 px-2.5 py-1 rounded-lg transition">
                    <CheckCircle size={11} /> Approve
                  </button>
                )}
              </td>
              <td className="px-5 py-3.5">
                <button onClick={() => { if (window.confirm("Delete this store?")) remove(s._id); }} className="text-slate-600 hover:text-red-400 transition"><Trash2 size={14} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableShell>
  );
};

/* ─── Admin Orders ───────────────────────────────────────────────────────── */
const STATUS_COLORS = {
  Processing: "bg-orange-900/50 text-orange-400",
  Shipped:    "bg-blue-900/50 text-blue-400",
  Delivered:  "bg-emerald-900/50 text-emerald-400",
  Cancelled:  "bg-red-900/50 text-red-500",
};

export const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0); const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1); const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await adminGetOrders({ page, limit: 15, status: filter || undefined }); if (data?.success) { setOrders(data.orders); setTotal(data.total); setPages(data.pages); } } catch {}
    setLoading(false);
  }, [page, filter]);
  useEffect(() => { load(); }, [load]); useEffect(() => setPage(1), [filter]);

  const updateStatus = async (id, status) => {
    try { const { data } = await adminUpdateOrderStatus(id, status); if (data?.success) setOrders(p => p.map(o => o._id === id ? data.order : o)); } catch {}
  };

  return (
    <TableShell title="Orders" total={total} page={page} pages={pages} setPage={setPage}>
      {/* Status filter */}
      <div className="flex gap-2 px-5 py-3.5 border-b border-slate-800 flex-wrap">
        {["", "Processing", "Shipped", "Delivered", "Cancelled"].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all
              ${filter === s ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-400 hover:text-white border border-slate-700"}`}>
            {s || "All"}
          </button>
        ))}
      </div>
      <table className="w-full text-sm">
        <thead className="bg-slate-800/50"><tr><Th>Order ID</Th><Th>Customer</Th><Th>Items</Th><Th>Total</Th><Th>Status</Th><Th>Date</Th></tr></thead>
        <tbody>
          {loading ? <Skeleton cols={6} /> : orders.length === 0 ? (
            <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">No orders found.</td></tr>
          ) : orders.map(o => (
            <tr key={o._id} className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
              <td className="px-5 py-3.5 font-bold text-white">#{o._id.slice(-6).toUpperCase()}</td>
              <td className="px-5 py-3.5">
                <p className="text-white font-medium">{o.user?.name ?? "—"}</p>
                <p className="text-slate-500 text-xs">{o.user?.email}</p>
              </td>
              <td className="px-5 py-3.5 text-slate-400 text-xs max-w-[160px] truncate">{o.items.map(i => i.name).join(", ")}</td>
              <td className="px-5 py-3.5 font-black text-white">₹{o.total.toLocaleString()}</td>
              <td className="px-5 py-3.5">
                <select value={o.status} onChange={e => updateStatus(o._id, e.target.value)}
                  className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl border-0 cursor-pointer focus:outline-none ${STATUS_COLORS[o.status] ?? "bg-slate-800 text-slate-400"}`}
                  style={{ background: "transparent" }}>
                  {["Processing","Shipped","Delivered","Cancelled"].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
              <td className="px-5 py-3.5 text-slate-500 text-xs whitespace-nowrap">
                {new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableShell>
  );
};

export default AdminPets;
