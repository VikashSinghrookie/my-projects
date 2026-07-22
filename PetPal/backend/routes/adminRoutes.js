import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import {
  getStats,
  getAllUsers, updateUserRole, deleteUser,
  adminGetAllPets, adminDeletePet, adminTogglePet,
  adminGetAllProducts, adminDeleteProduct, adminToggleProduct,
  adminGetAllStores, adminApproveStore, adminDeleteStore,
  adminGetAllOrders, adminUpdateOrderStatus,
} from "../controllers/adminController.js";

const r = express.Router();
r.use(adminAuth);   // all admin routes require admin role

r.get("/stats", getStats);

// Users
r.get("/users",            getAllUsers);
r.put("/users/:id/role",   updateUserRole);
r.delete("/users/:id",     deleteUser);

// Pets
r.get("/pets",              adminGetAllPets);
r.delete("/pets/:id",       adminDeletePet);
r.put("/pets/:id/toggle",   adminTogglePet);

// Products
r.get("/products",                adminGetAllProducts);
r.delete("/products/:id",         adminDeleteProduct);
r.put("/products/:id/toggle",     adminToggleProduct);

// Stores
r.get("/stores",              adminGetAllStores);
r.put("/stores/:id/approve",  adminApproveStore);
r.delete("/stores/:id",       adminDeleteStore);

// Orders
r.get("/orders",                   adminGetAllOrders);
r.put("/orders/:id/status",        adminUpdateOrderStatus);

export default r;
