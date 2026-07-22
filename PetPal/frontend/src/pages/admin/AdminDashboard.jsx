import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminGetStats, adminGetOrders, adminGetUsers } from "../../api";
import { Users, PawPrint, Package, Store, ClipboardList, TrendingUp, ArrowRight } from "lucide-react";

const StatCard = ({ label, value, icon: Icon, color, to, loading }) => (
  <Link to={to} className="group block bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all hover:-translate-y-0.5">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
      <ArrowRight size={14} className="text-slate-700 group-hover:text-slate-500 transition mt-1" />
    </div>
    <p className="text-2xl font-black text-white mb-1">
      {loading ? <span className="inline-block w-16 h-7 bg-slate-800 rounded animate-pulse" /> : value}
    </p>
    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
  </Link>
);

const STATUS_COLORS = {
  Processing: "bg-orange-900/50 text-orange-400",
  Shipped:    "bg-blue-900/50 text-blue-400",
  Delivered:  "bg-emerald-900/50 text-emerald-400",
  Cancelled:  "bg-red-900/50 text-red-400",
};

const AdminDashboard = () => {
  const [stats,   setStats]   = useState(null);
  const [orders,  setOrders]  = useState([]);
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminGetStats(), adminGetOrders({ limit: 5 }), adminGetUsers({ limit: 5 })])
      .then(([s, o, u]) => {
        if (s.data?.success)  setStats(s.data.stats);
        if (o.data?.success)  setOrders(o.data.orders);
        if (u.data?.success)  setUsers(u.data.users);
      }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Total Users",    value: stats?.users,    icon: Users,         color: "bg-blue-900/50 text-blue-400",    to: "/admin/users" },
    { label: "Pets Listed",    value: stats?.pets,     icon: PawPrint,      color: "bg-emerald-900/50 text-emerald-400", to: "/admin/pets" },
    { label: "Products",       value: stats?.products, icon: Package,       color: "bg-purple-900/50 text-purple-400",   to: "/admin/products" },
    { label: "Stores",         value: stats?.stores,   icon: Store,         color: "bg-amber-900/50 text-amber-400",     to: "/admin/stores" },
    { label: "Total Orders",   value: stats?.orders,   icon: ClipboardList, color: "bg-pink-900/50 text-pink-400",       to: "/admin/orders" },
    { label: "Revenue (₹)",    value: stats?.revenue != null ? `₹${stats.revenue.toLocaleString()}` : "—",
      icon: TrendingUp, color: "bg-teal-900/50 text-teal-400", to: "/admin/orders" },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Welcome to PetPal Admin Panel</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {cards.map(c => <StatCard key={c.label} {...c} loading={loading} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-emerald-400 hover:underline">View all →</Link>
          </div>
          {loading ? (
            <div className="p-5 space-y-3">{[1,2,3].map(i => <div key={i} className="h-12 bg-slate-800 rounded-xl animate-pulse" />)}</div>
          ) : orders.length === 0 ? (
            <p className="text-slate-500 text-sm p-5">No orders yet.</p>
          ) : (
            <div className="divide-y divide-slate-800">
              {orders.map(o => (
                <div key={o._id} className="flex items-center justify-between px-5 py-3.5">
                  <div>
                    <p className="text-sm font-bold text-white">#{o._id.slice(-6).toUpperCase()}</p>
                    <p className="text-xs text-slate-500">{o.user?.name ?? "—"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`badge text-[10px] ${STATUS_COLORS[o.status] ?? "bg-slate-800 text-slate-400"}`}>{o.status}</span>
                    <span className="text-sm font-black text-white">₹{o.total.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent users */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white">Recent Users</h2>
            <Link to="/admin/users" className="text-xs font-semibold text-emerald-400 hover:underline">View all →</Link>
          </div>
          {loading ? (
            <div className="p-5 space-y-3">{[1,2,3].map(i => <div key={i} className="h-12 bg-slate-800 rounded-xl animate-pulse" />)}</div>
          ) : users.length === 0 ? (
            <p className="text-slate-500 text-sm p-5">No users yet.</p>
          ) : (
            <div className="divide-y divide-slate-800">
              {users.map(u => (
                <div key={u._id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                    {u.name?.[0]?.toUpperCase() ?? "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{u.name}</p>
                    <p className="text-xs text-slate-500 truncate">{u.email}</p>
                  </div>
                  <span className={`badge text-[10px] ${u.role === "admin" ? "bg-red-900/50 text-red-400" : u.role === "storeuser" ? "bg-purple-900/50 text-purple-400" : "bg-slate-800 text-slate-400"}`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
