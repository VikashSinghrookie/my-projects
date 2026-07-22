import User    from "../models/userModel.js";
import Pet     from "../models/petModel.js";
import Product from "../models/productModel.js";
import Store   from "../models/storeModel.js";
import Order   from "../models/orderModel.js";

// ── Stats ────────────────────────────────────────────────────────────────────
export const getStats = async (req, res) => {
  try {
    const [users, pets, products, stores, orders] = await Promise.all([
      User.countDocuments(),
      Pet.countDocuments(),
      Product.countDocuments(),
      Store.countDocuments(),
      Order.countDocuments(),
    ]);
    const revenue = await Order.aggregate([
      { $match: { status: { $ne: "Cancelled" } } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);
    res.json({ success: true, stats: { users, pets, products, stores, orders, revenue: revenue[0]?.total ?? 0 } });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

// ── Users ────────────────────────────────────────────────────────────────────
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const q = search ? { $or: [{ name: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }] } : {};
    const [users, total] = await Promise.all([
      User.find(q).select("-password -verifyOtp -resetOtp").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)),
      User.countDocuments(q),
    ]);
    res.json({ success: true, users, total, pages: Math.ceil(total / limit) });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!["user", "admin", "storeuser"].includes(role)) return res.json({ success: false, message: "Invalid role" });
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password");
    res.json({ success: true, user });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "User deleted" });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

// ── Pets ─────────────────────────────────────────────────────────────────────
export const adminGetAllPets = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const q = search ? { $or: [{ name: { $regex: search, $options: "i" } }, { breed: { $regex: search, $options: "i" } }] } : {};
    const [pets, total] = await Promise.all([
      Pet.find(q).populate("owner", "name email").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)),
      Pet.countDocuments(q),
    ]);
    res.json({ success: true, pets, total, pages: Math.ceil(total / limit) });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminDeletePet = async (req, res) => {
  try {
    await Pet.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Pet deleted" });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminTogglePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    pet.isAvailable = !pet.isAvailable;
    await pet.save();
    res.json({ success: true, pet });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

// ── Products ─────────────────────────────────────────────────────────────────
export const adminGetAllProducts = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const q = search ? { name: { $regex: search, $options: "i" } } : {};
    const [products, total] = await Promise.all([
      Product.find(q).populate("owner", "name email").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)),
      Product.countDocuments(q),
    ]);
    res.json({ success: true, products, total, pages: Math.ceil(total / limit) });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminDeleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Product deleted" });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminToggleProduct = async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    p.isActive = !p.isActive;
    await p.save();
    res.json({ success: true, product: p });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

// ── Stores ───────────────────────────────────────────────────────────────────
export const adminGetAllStores = async (req, res) => {
  try {
    const stores = await Store.find().populate("owner", "name email").sort({ createdAt: -1 });
    res.json({ success: true, stores });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminApproveStore = async (req, res) => {
  try {
    const store = await Store.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    // also upgrade the owner's role
    await User.findByIdAndUpdate(store.owner, { role: "storeuser", storeId: store._id });
    res.json({ success: true, store });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminDeleteStore = async (req, res) => {
  try {
    const store = await Store.findByIdAndDelete(req.params.id);
    // downgrade owner back to user
    if (store) await User.findByIdAndUpdate(store.owner, { role: "user", storeId: null });
    res.json({ success: true, message: "Store deleted" });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

// ── Orders ───────────────────────────────────────────────────────────────────
export const adminGetAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const q = status ? { status } : {};
    const [orders, total] = await Promise.all([
      Order.find(q).populate("user", "name email").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)),
      Order.countDocuments(q),
    ]);
    res.json({ success: true, orders, total, pages: Math.ceil(total / limit) });
  } catch (e) { res.json({ success: false, message: e.message }); }
};

export const adminUpdateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate("user", "name email");
    res.json({ success: true, order });
  } catch (e) { res.json({ success: false, message: e.message }); }
};
