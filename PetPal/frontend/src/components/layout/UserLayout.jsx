import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext";

const UserLayout = () => {
  const { isAuthenticated } = useAuth();
  const [collapsed,  setCollapsed]  = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8F5] flex flex-col">
      <Navbar onSidebarToggle={() => setMobileOpen(o => !o)} />
      <div className="flex flex-1 overflow-hidden">
        {isAuthenticated && (
          <Sidebar
            collapsed={collapsed} setCollapsed={setCollapsed}
            mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
          />
        )}
        <main className="flex-1 overflow-y-auto min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
