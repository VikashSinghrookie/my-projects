import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use((res) => res, (err) => {
  if (err.response?.status === 401) window.dispatchEvent(new Event("auth:logout"));
  return Promise.reject(err);
});

export const registerUser  = (d)   => api.post("/api/auth/register", d);
export const loginUser     = (d)   => api.post("/api/auth/login", d);
export const logoutUser    = ()    => api.post("/api/auth/logout");
export const checkAuth     = ()    => api.get("/api/auth/is-auth");
export const sendVerifyOtp = ()    => api.post("/api/auth/send-verify-otp");
export const verifyAccount = (otp) => api.post("/api/auth/verify-account", { otp });
export const sendResetOtp  = (email) => api.post("/api/auth/send-reset-otp", { email });
export const resetPassword = (d)   => api.post("/api/auth/reset-password", d);

export const getUserData    = ()  => api.get("/api/user/data");
export const updateProfile  = (d) => api.put("/api/user/update", d);
export const changePassword = (d) => api.put("/api/user/change-password", d);

export const fetchPets    = (p)     => api.get("/api/pets", { params: p });
export const fetchPetById = (id)    => api.get(`/api/pets/${id}`);
export const fetchMyPets  = ()      => api.get("/api/pets/mine");
export const createPet    = (d)     => api.post("/api/pets", d);
export const updatePet    = (id, d) => api.put(`/api/pets/${id}`, d);
export const deletePet    = (id)    => api.delete(`/api/pets/${id}`);

export const fetchProducts    = (p)     => api.get("/api/products", { params: p });
export const fetchProductById = (id)    => api.get(`/api/products/${id}`);
export const fetchMyProducts  = ()      => api.get("/api/products/mine");
export const createProduct    = (d)     => api.post("/api/products", d);
export const updateProduct    = (id, d) => api.put(`/api/products/${id}`, d);
export const deleteProduct    = (id)    => api.delete(`/api/products/${id}`);

export const fetchStores    = ()      => api.get("/api/stores");
export const fetchStoreById = (id)    => api.get(`/api/stores/${id}`);
export const requestStore   = (d)     => api.post("/api/stores/request", d);
export const fetchMyStore   = ()      => api.get("/api/stores/mine");
export const updateMyStore  = (d)     => api.put("/api/stores/mine", d);

export const fetchCart      = ()   => api.get("/api/cart");
export const addToCart      = (d)  => api.post("/api/cart/add", d);
export const updateCartItem = (d)  => api.put("/api/cart/update", d);
export const removeFromCart = (id) => api.delete(`/api/cart/item/${id}`);
export const clearCart      = ()   => api.delete("/api/cart/clear");

export const placeOrder     = (d)  => api.post("/api/orders/place", d);
export const fetchMyOrders  = ()   => api.get("/api/orders");
export const fetchOrderById = (id) => api.get(`/api/orders/${id}`);
export const cancelOrder    = (id) => api.put(`/api/orders/${id}/cancel`);

export const adminGetStats          = ()             => api.get("/api/admin/stats");
export const adminGetUsers          = (p)            => api.get("/api/admin/users", { params: p });
export const adminUpdateUserRole    = (id, role)     => api.put(`/api/admin/users/${id}/role`, { role });
export const adminDeleteUser        = (id)           => api.delete(`/api/admin/users/${id}`);
export const adminGetPets           = (p)            => api.get("/api/admin/pets", { params: p });
export const adminDeletePet         = (id)           => api.delete(`/api/admin/pets/${id}`);
export const adminTogglePet         = (id)           => api.put(`/api/admin/pets/${id}/toggle`);
export const adminGetProducts       = (p)            => api.get("/api/admin/products", { params: p });
export const adminDeleteProduct     = (id)           => api.delete(`/api/admin/products/${id}`);
export const adminToggleProduct     = (id)           => api.put(`/api/admin/products/${id}/toggle`);
export const adminGetStores         = ()             => api.get("/api/admin/stores");
export const adminApproveStore      = (id)           => api.put(`/api/admin/stores/${id}/approve`);
export const adminDeleteStore       = (id)           => api.delete(`/api/admin/stores/${id}`);
export const adminGetOrders         = (p)            => api.get("/api/admin/orders", { params: p });
export const adminUpdateOrderStatus = (id, status)   => api.put(`/api/admin/orders/${id}/status`, { status });

export default api;
