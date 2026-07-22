import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Home, PawPrint, Package, Store,
  ShoppingCart, ClipboardList, Bell, User, LogOut,
  PlusSquare, ShoppingBag, ChevronLeft, ChevronRight, X
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const COMMON = [
  { label: "Dashboard",     to: "/dashboard",     Icon: LayoutDashboard },
  { label: "Home",          to: "/",              Icon: Home,  exact: true },
  { label: "Pets",          to: "/pet",           Icon: PawPrint },
  { label: "Products",      to: "/products",      Icon: Package },
  { label: "Stores",        to: "/all-stores",    Icon: Store },
  { label: "Cart",          to: "/cart",          Icon: ShoppingCart },
  { label: "Orders",        to: "/orders",        Icon: ClipboardList },
  { label: "Notifications", to: "/notifications", Icon: Bell },
  { label: "Profile",       to: "/profile",       Icon: User },
];

const ROLE_ITEMS = {
  user:      [{ label: "Open Store",      to: "/open-store",   Icon: Store }],
  storeuser: [
    { label: "My Store",      to: "/my-store",    Icon: ShoppingBag },
    { label: "Add Listing",   to: "/add-product", Icon: PlusSquare },
  ],
};

const NavItem = ({ to, Icon, label, collapsed, exact }) => (
  <NavLink to={to} end={exact}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
      ${isActive
        ? "bg-emerald-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`
    }
    title={collapsed ? label : undefined}
  >
    <Icon size={16} className="flex-shrink-0" />
    {!collapsed && <span className="truncate">{label}</span>}
  </NavLink>
);

const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const { role, logout } = useAuth();
  const navigate = useNavigate();
  const roleItems = ROLE_ITEMS[role] ?? [];

  const content = (isMobile = false) => (
    <div className={`flex flex-col h-full bg-white border-r border-slate-100 transition-all duration-300 ${!isMobile && collapsed ? "w-[64px]" : "w-56"}`}>
      <div className={`flex items-center h-[58px] border-b border-slate-100 px-3 flex-shrink-0 ${!isMobile && collapsed ? "justify-center" : "justify-between"}`}>
        {(isMobile || !collapsed) && (
          <span className="font-black text-[17px] text-slate-900 tracking-tight">
            Pet<span className="text-emerald-500">Pal</span>
          </span>
        )}
        {isMobile
          ? <button onClick={() => setMobileOpen(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"><X size={16} /></button>
          : (
            <button onClick={() => setCollapsed(c => !c)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition">
              {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
            </button>
          )
        }
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5 scrollbar-none">
        {COMMON.map(item => (
          <NavItem key={item.to} {...item} collapsed={!isMobile && collapsed} />
        ))}
        {roleItems.length > 0 && (
          <>
            {(isMobile || !collapsed) && (
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-3 pt-4 pb-1">
                {role === "storeuser" ? "My Store" : "Grow"}
              </p>
            )}
            {!isMobile && collapsed && <div className="my-2 border-t border-slate-100 mx-2" />}
            {roleItems.map(item => (
              <NavItem key={item.to} {...item} collapsed={!isMobile && collapsed} />
            ))}
          </>
        )}
      </nav>

      <div className="px-2 pb-4 border-t border-slate-100 pt-2 flex-shrink-0">
        <button
          onClick={() => { logout(navigate); setMobileOpen(false); }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition
            ${!isMobile && collapsed ? "justify-center" : ""}`}
          title={!isMobile && collapsed ? "Logout" : undefined}
        >
          <LogOut size={16} className="flex-shrink-0" />
          {(isMobile || !collapsed) && "Logout"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:flex flex-shrink-0 h-screen sticky top-0">{content()}</aside>
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-50 animate-[slideInLeft_0.25s_ease] flex-shrink-0">
            <style>{`@keyframes slideInLeft{from{transform:translateX(-100%)}to{transform:translateX(0)}}`}</style>
            {content(true)}
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
