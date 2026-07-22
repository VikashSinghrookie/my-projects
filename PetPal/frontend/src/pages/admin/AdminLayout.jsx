import React, { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, Users, PawPrint, Package,
  Store, ClipboardList, LogOut, Menu, X, ChevronRight
} from "lucide-react";

const NAV = [
  { to: "/admin",          label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/users",    label: "Users",     icon: Users },
  { to: "/admin/pets",     label: "Pets",      icon: PawPrint },
  { to: "/admin/products", label: "Products",  icon: Package },
  { to: "/admin/stores",   label: "Stores",    icon: Store },
  { to: "/admin/orders",   label: "Orders",    icon: ClipboardList },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="flex flex-col h-full w-60 bg-slate-900 border-r border-slate-800">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-[64px] border-b border-slate-800 flex-shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-sm">🐾</div>
        <div>
          <p className="font-black text-white text-[15px] leading-none">PetPal</p>
          <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Admin</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${isActive ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`
            }
            onClick={() => setOpen(false)}
          >
            <Icon size={16} className="flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="px-3 pb-4 border-t border-slate-800 pt-3 flex-shrink-0">
        <div className="flex items-center gap-2.5 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-black flex-shrink-0">
            {user?.name?.[0]?.toUpperCase() ?? "A"}
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-bold truncate">{user?.name}</p>
            <p className="text-slate-500 text-[10px] truncate">{user?.email}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to="/" className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600 px-3 py-2 rounded-xl transition">
            <ChevronRight size={12} /> Back to App
          </Link>
          <button onClick={() => logout(navigate)}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 border border-slate-700 hover:border-red-800 px-3 py-2 rounded-xl transition">
            <LogOut size={12} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-shrink-0 h-screen sticky top-0">{sidebar}</aside>

      {/* Mobile sidebar overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="relative z-50 flex flex-shrink-0">
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-[64px] bg-slate-900 border-b border-slate-800 flex items-center justify-between px-5 flex-shrink-0">
          <button onClick={() => setOpen(true)} className="md:hidden text-slate-400 hover:text-white transition p-1">
            <Menu size={20} />
          </button>
          <div className="hidden md:flex items-center gap-2 text-slate-500 text-sm">
            <span className="text-emerald-400 font-bold">Admin Panel</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge bg-emerald-900 text-emerald-400 text-[10px]">admin</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-black">
              {user?.name?.[0]?.toUpperCase() ?? "A"}
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
