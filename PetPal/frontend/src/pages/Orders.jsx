// Orders.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchMyOrders, cancelOrder } from "../api";
import { ArrowLeft, Package } from "lucide-react";

const STATUS = {
  Delivered:  "bg-emerald-100 text-emerald-700",
  Shipped:    "bg-blue-100 text-blue-700",
  Processing: "bg-orange-100 text-orange-700",
  Cancelled:  "bg-red-100 text-red-600",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders().then(({ data }) => { if (data?.success) setOrders(data.orders); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    const { data } = await cancelOrder(id);
    if (data?.success) setOrders(p => p.map(o => o._id === id ? data.order : o));
  };

  if (loading) return (
    <div className="page-wrapper animate-pulse space-y-4">
      {[1,2,3].map(i => <div key={i} className="h-20 bg-slate-200 rounded-2xl" />)}
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/dashboard" className="text-slate-400 hover:text-emerald-600"><ArrowLeft size={18} /></Link>
        <h1 className="section-title">Order History</h1>
      </div>
      {orders.length === 0 ? (
        <div className="text-center py-24">
          <Package size={48} className="text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-700 mb-2">No orders yet</h3>
          <Link to="/products" className="btn-primary mt-2">Start Shopping</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map(o => (
            <div key={o._id} className="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-black text-slate-800">#{o._id.slice(-6).toUpperCase()}</span>
                  <span className={`badge ${STATUS[o.status] ?? "bg-slate-100 text-slate-600"}`}>{o.status}</span>
                </div>
                <p className="text-xs text-slate-500">{o.items.map(i => `${i.name} ×${i.qty}`).join(", ")}</p>
                <p className="text-[11px] text-slate-400 mt-1">{new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <p className="text-base font-black text-slate-900">₹{o.total.toLocaleString()}</p>
                {o.status === "Processing" && (
                  <button onClick={() => handleCancel(o._id)} className="text-xs font-semibold text-red-500 border border-red-100 hover:bg-red-50 px-3 py-1.5 rounded-xl transition">Cancel</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
