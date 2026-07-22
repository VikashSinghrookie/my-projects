import Store from "../models/storeModel.js";
import User from "../models/userModel.js";

export const getAllStores = async (req, res) => {
  try {
    const stores = await Store.find({ isApproved: true });
    return res.json({ success: true, stores });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getStoreById = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).populate("owner", "name email");
    if (!store) return res.json({ success: false, message: "Store not found" });
    return res.json({ success: true, store });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const requestStore = async (req, res) => {
  try {
    const existing = await Store.findOne({ owner: req.user.userId });
    if (existing) return res.json({ success: false, message: "You already have a store" });
    const store = await Store.create({ ...req.body, owner: req.user.userId, isApproved: true });
    // Auto-approve for now; in production, admin approves
    await User.findByIdAndUpdate(req.user.userId, { role: "storeuser", storeId: store._id });
    return res.json({ success: true, store, message: "Store created and activated!" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getMyStore = async (req, res) => {
  try {
    const store = await Store.findOne({ owner: req.user.userId });
    if (!store) return res.json({ success: false, message: "No store found" });
    return res.json({ success: true, store });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const updateMyStore = async (req, res) => {
  try {
    const store = await Store.findOneAndUpdate(
      { owner: req.user.userId },
      req.body,
      { new: true }
    );
    return res.json({ success: true, store });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
