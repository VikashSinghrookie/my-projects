import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchMyOrders, fetchCart } from "../api";
import {
  Package, ShoppingCart, Heart, Bell,
  ArrowRight, CheckCircle, AlertCircle, TrendingUp
} from "lucide-react";

const StatCard = ({ label, value, icon: Icon, color, to }) => (
  <Link to={to} className="card p-5 flex items-center gap-4 hover:-translate-y-0.5 group transition-all">
    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${color}`}>
      <Icon size={19} />
    </div>
    <div>
      <p className="text-2xl font-black text-slate-900">{value}</p>
      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
    </div>
  </Link>
);

const QuickLink = ({ to, icon, label, desc, color }) => (
  <Link to={to} className="card p-5 flex items-start gap-4 hover:-translate-y-0.5 group transition-all">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${color} group-hover:scale-105 transition-transform`}>
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-bold text-slate-800">{label}</p>
      <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
    </div>
    <ArrowRight size={14} className="text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all mt-1 flex-shrink-0" />
  </Link>
);

const STATUS_STYLE = {
  Delivered:  "bg-emerald-100 text-emerald-700",
  Shipped:    "bg-blue-100 text-blue-700",
  Processing: "bg-orange-100 text-orange-700",
  Cancelled:  "bg-red-100 text-red-600",
};

const Dashboard = () => {
  const { user, role, cartCount } = useAuth();
  const [orders,     setOrders]     = useState([]);
  const [cartItems,  setCartItems]  = useState(0);
  const [loading,    setLoading]    = useState(true);

  const firstName = user?.name?.split(" ")[0] ?? "there";

  useEffect(() => {
    Promise.all([
      fetchMyOrders().then(({ data }) => { if (data?.success) setOrders(data.orders); }),
      fetchCart().then(({ data }) => { if (data?.success) setCartItems(data.cart.items?.reduce((s, i) => s + i.qty, 0) ?? 0); }),
    ]).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const recentOrders = orders.slice(0, 3);

  return (
    <div className="page-wrapper">
      {/* Greeting */}
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Your Dashboard</p>
        <h1 className="text-3xl font-black text-slate-900">Hey, {firstName} 👋</h1>
        <p className="text-slate-500 text-sm mt-1">Welcome back to PetPal.</p>

        {/* Verify email banner */}
        {!user?.isAccountVerified && (
          <div className="mt-4 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3">
            <AlertCircle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-700">Email not verified</p>
              <p className="text-xs text-amber-600 mt-0.5">
                <Link to="/verify-otp" className="underline font-bold">Click here to verify</Link> and unlock all features.
              </p>
            </div>
          </div>
        )}

        {/* Admin shortcut */}
        {role === "admin" && (
          <div className="mt-3 flex items-center gap-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
            <TrendingUp size={16} className="text-red-500 flex-shrink-0" />
            <p className="text-sm font-semibold text-red-700">
              You have admin access.{" "}
              <Link to="/admin" className="underline font-bold">Open Admin Panel →</Link>
            </p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <StatCard label="Orders"     value={loading ? "…" : orders.length} icon={Package}      color="bg-blue-50 text-blue-500"     to="/orders" />
        <StatCard label="Cart Items" value={loading ? "…" : cartItems}     icon={ShoppingCart} color="bg-orange-50 text-orange-500"  to="/cart" />
        <StatCard label="Saved Pets" value="0"                              icon={Heart}        color="bg-rose-50 text-rose-500"      to="/pet" />
        <StatCard label="Alerts"     value="2"                              icon={Bell}         color="bg-purple-50 text-purple-500"  to="/notifications" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick links */}
        <div className="lg:col-span-1">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Quick Access</h2>
          <div className="flex flex-col gap-3">
            <QuickLink to="/pet"       icon="🐶" label="Browse Pets"    desc="Find your next companion"  color="bg-emerald-50" />
            <QuickLink to="/products"  icon="🛍️" label="Shop Products"  desc="Premium pet supplies"      color="bg-blue-50" />
            <QuickLink to="/cart"      icon="🛒" label="My Cart"        desc={`${cartItems} item${cartItems !== 1 ? "s" : ""} waiting`} color="bg-orange-50" />
            {role === "user"      && <QuickLink to="/open-store"  icon="🏪" label="Open a Store"  desc="Start selling on PetPal"  color="bg-purple-50" />}
            {role === "storeuser" && <QuickLink to="/my-store"    icon="🏬" label="My Store"      desc="Manage your listings"     color="bg-teal-50" />}
            {role === "storeuser" && <QuickLink to="/add-product" icon="➕" label="Add Listing"   desc="Add a pet or product"     color="bg-amber-50" />}
            {role === "admin"     && <QuickLink to="/admin"       icon="⚙️" label="Admin Panel"   desc="Manage platform"          color="bg-red-50" />}
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Recent Orders */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Recent Orders</h2>
              <Link to="/orders" className="text-xs font-bold text-emerald-600 hover:underline">View all →</Link>
            </div>
            {loading ? (
              <div className="flex flex-col gap-3 animate-pulse">
                {[1,2].map(i => <div key={i} className="h-16 bg-slate-200 rounded-2xl" />)}
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="card p-6 text-center">
                <Package size={32} className="text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-600 mb-3">No orders yet</p>
                <Link to="/products" className="btn-primary text-xs py-2">Start Shopping</Link>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {recentOrders.map(o => (
                  <div key={o._id} className="card p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-black text-slate-800">#{o._id.slice(-6).toUpperCase()}</p>
                        <span className={`badge text-[10px] ${STATUS_STYLE[o.status] ?? "bg-slate-100 text-slate-600"}`}>{o.status}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{o.items?.map(i => i.name).join(", ")}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                    </div>
                    <p className="text-base font-black text-slate-900 flex-shrink-0">₹{o.total?.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Account card */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Account</h2>
            <div className="card p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl font-black flex-shrink-0">
                {user?.name?.[0]?.toUpperCase() ?? "?"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-black text-slate-900 text-base truncate">{user?.name}</p>
                <p className="text-sm text-slate-400 truncate">{user?.email}</p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className={`badge text-[10px] ${role === "admin" ? "bg-red-100 text-red-700" : role === "storeuser" ? "bg-purple-100 text-purple-700" : "bg-emerald-100 text-emerald-700"}`}>
                    {role}
                  </span>
                  {user?.isAccountVerified
                    ? <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600"><CheckCircle size={10} />Verified</span>
                    : <Link to="/verify-otp" className="text-[10px] font-bold text-amber-500 hover:underline">⚠ Verify email</Link>
                  }
                </div>
              </div>
              <Link to="/profile" className="btn-outline text-xs py-2 flex-shrink-0">Edit Profile</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
