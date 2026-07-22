import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Bell, ShoppingBag, Menu, X, ChevronDown,
  LayoutDashboard, Package, User, LogOut, Store, PawPrint
} from "lucide-react";

function useClickOutside(ref, fn) {
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) fn(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [ref, fn]);
}

const NAV = [
  { label: "Home",     to: "/" },
  { label: "Pets",     to: "/pet" },
  { label: "Products", to: "/products" },
  { label: "Stores",   to: "/all-stores" },
  { label: "Blog",     to: "/blog" },
];

const NOTIFS = [
  { id: 1, icon: "📦", bg: "bg-blue-50",    msg: "Your order has been shipped!",          time: "2 min ago",  unread: true },
  { id: 2, icon: "🐾", bg: "bg-emerald-50", msg: "New pet listings near you",             time: "1 hr ago",   unread: false },
  { id: 3, icon: "🏷️", bg: "bg-orange-50",  msg: "30% off pet food this weekend",         time: "3 hrs ago",  unread: false },
];

/* ─── Notification bell ──────────────────────────────────────────────────── */
const NotifBell = () => {
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState(NOTIFS);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));
  const unread = notifs.filter(n => n.unread).length;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className={`relative w-9 h-9 flex items-center justify-center rounded-xl border transition-all
          ${open ? "bg-emerald-50 border-emerald-200 text-emerald-600" : "border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"}`}
      >
        <Bell size={16} />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center px-[3px] border-2 border-white">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute top-[calc(100%+8px)] right-0 w-72 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden z-50 animate-slideDown">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <span className="text-sm font-bold text-slate-800">Notifications</span>
            {unread > 0 && (
              <button onClick={() => setNotifs(p => p.map(n => ({ ...n, unread: false })))}
                className="text-[11px] font-bold text-emerald-600 hover:underline">
                Mark all read
              </button>
            )}
          </div>
          {notifs.map(n => (
            <div key={n.id}
              onClick={() => setNotifs(p => p.map(x => x.id === n.id ? { ...x, unread: false } : x))}
              className={`flex items-start gap-2.5 px-4 py-3 cursor-pointer border-b border-slate-50 last:border-0 transition-colors
                ${n.unread ? "bg-emerald-50/60 hover:bg-emerald-50" : "hover:bg-slate-50"}`}>
              <div className={`w-8 h-8 ${n.bg} rounded-[9px] flex items-center justify-center text-sm flex-shrink-0`}>{n.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-700 leading-snug">{n.msg}</p>
                <p className="text-[10.5px] text-slate-400 mt-0.5">{n.time}</p>
              </div>
              {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0 mt-1.5" />}
            </div>
          ))}
          <div className="px-4 py-2.5 border-t border-slate-100 text-center">
            <Link to="/notifications" onClick={() => setOpen(false)} className="text-xs font-bold text-emerald-600 hover:underline">
              View all →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── Profile dropdown ───────────────────────────────────────────────────── */
const ProfileMenu = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));
  const initials = user?.name ? user.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() : "ME";

  return (
    <div ref={ref} className="relative hidden md:block">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-700 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 px-3 py-2 rounded-xl transition-all"
      >
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-[10px] font-black text-white">
          {initials}
        </div>
        {user?.name?.split(" ")[0] ?? "Account"}
        <ChevronDown size={12} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+8px)] right-0 w-52 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden z-50 animate-slideDown">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-bold text-slate-800 truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
          </div>
          {[
            { to: "/dashboard", icon: <LayoutDashboard size={14} />, label: "Dashboard" },
            { to: "/orders",    icon: <Package size={14} />,         label: "Orders" },
            { to: "/profile",   icon: <User size={14} />,            label: "Profile" },
          ].map(item => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
              {item.icon}{item.label}
            </Link>
          ))}
          <div className="border-t border-slate-100">
            <button onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
              <LogOut size={14} />Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── Main Navbar ────────────────────────────────────────────────────────── */
const Navbar = ({ onSidebarToggle }) => {
  const { isAuthenticated, user, logout, cartCount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLogout = () => { logout(navigate); setMenuOpen(false); };

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 px-4 py-[5px] flex items-center justify-center gap-2">
        <span className="bg-orange-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded">NEW</span>
        <p className="text-emerald-200 text-[11px] font-medium">
          Free shipping on orders over ₹499 — use code <span className="text-white font-bold">PETPAL</span>
        </p>
      </div>

      {/* Nav bar */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[58px] gap-4">

            {/* Left: toggle + logo */}
            <div className="flex items-center gap-2">
              {isAuthenticated && (
                <button onClick={onSidebarToggle} className="md:hidden p-2 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition">
                  <Menu size={18} />
                </button>
              )}
              <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
                <div className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-[17px] shadow-[0_2px_8px_rgba(16,185,129,0.3)] group-hover:scale-105 transition-transform">
                  🐾
                </div>
                <span className="hidden sm:block font-black text-[19px] text-slate-900 tracking-tight">
                  Pet<span className="text-emerald-500">Pal</span>
                </span>
              </Link>
            </div>

            {/* Nav links pill — desktop */}
            <div className="hidden md:flex items-center gap-0.5 bg-slate-100 rounded-[11px] p-[3px]">
              {NAV.map(({ label, to }) => (
                <NavLink key={to} to={to} end={to === "/"}
                  className={({ isActive }) =>
                    `text-[12.5px] font-semibold px-3.5 py-[6px] rounded-[8px] transition-all
                    ${isActive ? "text-emerald-700 bg-white shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-white/70"}`
                  }>
                  {label}
                </NavLink>
              ))}
            </div>

            {/* Right cluster */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <NotifBell />

              {isAuthenticated ? (
                <ProfileMenu user={user} onLogout={handleLogout} />
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link to="/login" className="btn-outline text-[12.5px] py-2 px-3">Login</Link>
                  <Link to="/register" className="btn-primary text-[12.5px] py-2 px-3">Register</Link>
                </div>
              )}

              <Link to="/cart" className="relative flex items-center gap-1.5 text-[12.5px] font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.97]">
                <ShoppingBag size={15} />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] bg-orange-500 text-white text-[9px] font-black rounded-full flex items-center justify-center px-[3px] border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button onClick={() => setMenuOpen(m => !m)} className="md:hidden p-2 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition">
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden border-t border-slate-100 py-3 flex flex-col gap-1 animate-slideDown">
              {NAV.map(({ label, to }) => (
                <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold transition-colors
                    ${isActive ? "text-emerald-700 bg-emerald-50" : "text-slate-600 hover:bg-slate-50"}`
                  }>
                  {label}
                </NavLink>
              ))}
              <div className="pt-2 border-t border-slate-100 mt-1 flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="btn-outline w-full justify-center">Dashboard</Link>
                    <button onClick={handleLogout} className="w-full text-sm font-semibold text-red-500 border border-red-100 hover:bg-red-50 py-2.5 rounded-xl transition">Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-outline w-full justify-center">Login</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">Register</Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
