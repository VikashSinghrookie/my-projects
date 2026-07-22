import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Spinner = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F8F5] gap-3">
    <div className="w-10 h-10 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin" />
    <p className="text-sm text-slate-400 font-medium">Checking session…</p>
  </div>
);

const ProtectedRoute = ({ role, children }) => {
  const { isAuthenticated, role: userRole, loading } = useAuth();
  if (loading) return <Spinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role && userRole !== role) return <Navigate to="/" replace />;
  return children ?? <Outlet />;
};

export default ProtectedRoute;
