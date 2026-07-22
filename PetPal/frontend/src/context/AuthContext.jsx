import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { checkAuth, getUserData, logoutUser, fetchCart } from "../api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,            setUser]            = useState(null);
  const [role,            setRole]            = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading,         setLoading]         = useState(true);
  const [cartCount,       setCartCount]       = useState(0);

  const refreshCart = useCallback(async () => {
    try {
      const { data } = await fetchCart();
      if (data?.success) setCartCount(data.cart.items.reduce((s, i) => s + i.qty, 0));
    } catch { setCartCount(0); }
  }, []);

  const bootstrap = useCallback(async () => {
    setLoading(true);
    try {
      const { data: authData } = await checkAuth();
      if (authData?.success) {
        setIsAuthenticated(true);
        const { data: ud } = await getUserData();
        const userData = ud?.userData ?? null;
        setUser(userData);
        setRole(userData?.role ?? "user");
        refreshCart();
      } else {
        setUser(null); setRole(null); setIsAuthenticated(false); setCartCount(0);
      }
    } catch {
      setUser(null); setRole(null); setIsAuthenticated(false); setCartCount(0);
    } finally {
      setLoading(false);
    }
  }, [refreshCart]);

  useEffect(() => {
    bootstrap();
    const onForceLogout = () => { setUser(null); setRole(null); setIsAuthenticated(false); setCartCount(0); };
    window.addEventListener("auth:logout", onForceLogout);
    return () => window.removeEventListener("auth:logout", onForceLogout);
  }, [bootstrap]);

  const loginSuccess = useCallback(async () => { await bootstrap(); }, [bootstrap]);

  const logout = async (navigate) => {
    try { await logoutUser(); } catch {}
    setUser(null); setRole(null); setIsAuthenticated(false); setCartCount(0);
    if (navigate) navigate("/login");
  };

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await getUserData();
      const userData = data?.userData ?? null;
      setUser(userData); setRole(userData?.role ?? "user");
    } catch {}
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, isAuthenticated, loading, cartCount, refreshCart, loginSuccess, logout, refreshUser, verifyAuth: bootstrap }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};

export default AuthContext;
