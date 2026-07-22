import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import UserLayout     from "./components/layout/UserLayout";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import Home           from "./pages/Home";
import Pets           from "./pages/Pets";
import PetDetails     from "./pages/PetDetails";
import Products       from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AllStores      from "./pages/AllStores";
import StoreDetails   from "./pages/StoreDetails";
import AllArticles    from "./pages/AllArticles";
import BlogDetails    from "./pages/BlogDetails";

import Login          from "./pages/auth/Login";
import Register       from "./pages/auth/Register";
import VerifyOtp      from "./pages/auth/VerifyOtp";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword  from "./pages/auth/ResetPassword";

import Dashboard      from "./pages/Dashboard";
import Cart           from "./pages/Cart";
import Orders         from "./pages/Orders";
import Profile        from "./pages/Profile";
import Notifications  from "./pages/Notifications";
import OpenStore      from "./pages/OpenStore";
import MyStore        from "./pages/MyStore";
import AddProduct     from "./pages/AddProduct";

// Admin
import AdminLayout    from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers     from "./pages/admin/AdminUsers";
import AdminPets      from "./pages/admin/AdminPets";
import AdminProducts  from "./pages/admin/AdminProducts";
import AdminStores    from "./pages/admin/AdminStores";
import AdminOrders    from "./pages/admin/AdminOrders";

function App() {
  return (
    <Routes>
      {/* ── Main app (with Navbar + Sidebar) ── */}
      <Route element={<UserLayout />}>
        {/* Public */}
        <Route path="/"             element={<Home />} />
        <Route path="/pet"          element={<Pets />} />
        <Route path="/pet/:id"      element={<PetDetails />} />
        <Route path="/products"     element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/all-stores"   element={<AllStores />} />
        <Route path="/store/:id"    element={<StoreDetails />} />
        <Route path="/blog"         element={<AllArticles />} />
        <Route path="/blog/:id"     element={<BlogDetails />} />

        {/* Auth */}
        <Route path="/login"           element={<Login />} />
        <Route path="/register"        element={<Register />} />
        <Route path="/verify-otp"      element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password"  element={<ResetPassword />} />

        {/* Protected – logged in */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard"     element={<Dashboard />} />
          <Route path="/cart"          element={<Cart />} />
          <Route path="/orders"        element={<Orders />} />
          <Route path="/profile"       element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/open-store"    element={<OpenStore />} />
        </Route>

        {/* Protected – storeuser only */}
        <Route element={<ProtectedRoute role="storeuser" />}>
          <Route path="/my-store"    element={<MyStore />} />
          <Route path="/add-product" element={<AddProduct />} />
        </Route>
      </Route>

      {/* ── Admin panel (separate layout, no sidebar) ── */}
      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index                element={<AdminDashboard />} />
          <Route path="users"         element={<AdminUsers />} />
          <Route path="pets"          element={<AdminPets />} />
          <Route path="products"      element={<AdminProducts />} />
          <Route path="stores"        element={<AdminStores />} />
          <Route path="orders"        element={<AdminOrders />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
