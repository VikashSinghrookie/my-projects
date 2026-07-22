import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchCart, updateCartItem, removeFromCart, clearCart, placeOrder } from "../api";
import { useAuth } from "../context/AuthContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CheckCircle } from "lucide-react";

// Helper: cart item from backend has item.product which may be a populated object or ObjectId string
const getId = (item) =>
  typeof item.product === "object" ? item.product._id : item.product;

const getImage = (item) =>
  typeof item.product === "object" ? (item.product.image || item.image) : item.image;

const Cart = () => {
  const { refreshCart } = useAuth();
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [address, setAddress] = useState("");
  const [ordered, setOrdered] = useState(false);
  const [error,   setError]   = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await fetchCart();
      if (data?.success) setItems(data.cart.items ?? []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateQty = async (productId, qty) => {
    try {
      const { data } = await updateCartItem({ productId, qty });
      if (data?.success) { setItems(data.cart.items ?? []); refreshCart(); }
    } catch {}
  };

  const remove = async (productId) => {
    try {
      const { data } = await removeFromCart(productId);
      if (data?.success) { setItems(data.cart.items ?? []); refreshCart(); }
    } catch {}
  };

  const handleClear = async () => {
    try {
      await clearCart();
      setItems([]); refreshCart();
    } catch {}
  };

  const handleOrder = async () => {
    if (!address.trim()) { setError("Please enter a delivery address."); return; }
    setPlacing(true); setError("");
    try {
      const { data } = await placeOrder({ address });
      if (data?.success) {
        setOrdered(true); setItems([]); refreshCart();
      } else setError(data?.message ?? "Failed to place order.");
    } catch { setError("Something went wrong."); }
    setPlacing(false);
  };

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  if (loading) return (
    <div className="page-wrapper animate-pulse space-y-4">
      {[1,2,3].map(i => <div key={i} className="h-24 bg-slate-200 rounded-2xl" />)}
    </div>
  );

  if (ordered) return (
    <div className="page-wrapper flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
        <CheckCircle size={36} className="text-emerald-600" />
      </div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Order Placed! 🎉</h2>
      <p className="text-slate-500 mb-6">Your order has been placed successfully.</p>
      <div className="flex gap-3">
        <Link to="/orders" className="btn-primary">View Orders</Link>
        <Link to="/products" className="btn-outline">Continue Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/" className="text-slate-400 hover:text-emerald-600 transition"><ArrowLeft size={18} /></Link>
        <h1 className="section-title">Your Cart</h1>
        <span className="text-sm text-slate-400">({items.length} item{items.length !== 1 ? "s" : ""})</span>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 text-center gap-4">
          <ShoppingBag size={48} className="text-slate-300" />
          <h3 className="text-xl font-bold text-slate-700">Your cart is empty</h3>
          <p className="text-slate-400 text-sm max-w-xs">Add some amazing pet products to get started!</p>
          <Link to="/products" className="btn-primary mt-2">Browse Products</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map(item => {
              const pid   = getId(item);
              const thumb = getImage(item);
              return (
                <div key={pid} className="card p-4 flex items-center gap-4">
                  <img
                    src={thumb || "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=120"}
                    alt={item.name}
                    className="w-[72px] h-[72px] object-cover rounded-xl flex-shrink-0 bg-slate-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{item.name}</p>
                    <p className="text-emerald-600 font-black text-base mt-1">₹{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => updateQty(pid, item.qty - 1)}
                      className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition text-slate-600">
                      <Minus size={13} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-800">{item.qty}</span>
                    <button
                      onClick={() => updateQty(pid, item.qty + 1)}
                      className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition text-slate-600">
                      <Plus size={13} />
                    </button>
                  </div>
                  <button onClick={() => remove(pid)} className="ml-1 text-slate-300 hover:text-red-400 transition flex-shrink-0">
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
            <button
              onClick={handleClear}
              className="text-xs font-semibold text-red-400 hover:text-red-600 self-start flex items-center gap-1 transition mt-1">
              <Trash2 size={12} /> Clear cart
            </button>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <h3 className="font-bold text-slate-800 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal ({items.reduce((s,i) => s + i.qty, 0)} items)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Delivery</span>
                  <span className="text-emerald-600 font-semibold">Free</span>
                </div>
                <div className="flex justify-between font-black text-slate-900 text-base border-t border-slate-100 pt-2 mt-1">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Delivery Address *</label>
                <textarea
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  rows={3}
                  placeholder="Enter full delivery address…"
                  className="input resize-none text-sm"
                />
              </div>
              {error && <p className="text-xs text-red-500 mb-3">{error}</p>}
              <button
                onClick={handleOrder}
                disabled={placing}
                className="btn-primary w-full justify-center py-3 text-sm">
                {placing ? "Placing Order…" : "Place Order →"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
