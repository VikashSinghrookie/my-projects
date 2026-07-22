import Product from "../models/productModel.js";
import User    from "../models/userModel.js";

export const getAllProducts = async (req, res) => {
  try {
    const { category, search, sort = "rating", page = 1, limit = 12 } = req.query;
    const query = { isActive: true };
    if (category && category !== "all") query.category = category;
    if (search) query.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
    const sortObj = sort === "price_asc" ? { price: 1 } : sort === "price_desc" ? { price: -1 } : { rating: -1 };
    const total    = await Product.countDocuments(query);
    const products = await Product.find(query).sort(sortObj).skip((page - 1) * limit).limit(Number(limit));
    return res.json({ success: true, products, total, pages: Math.ceil(total / limit) });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("storeId", "name location");
    if (!product) return res.json({ success: false, message: "Product not found" });
    return res.json({ success: true, product });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const createProduct = async (req, res) => {
  try {
    // Auto-attach storeId from the user's profile if they have one
    const user = await User.findById(req.user.userId).select("storeId");
    const product = await Product.create({
      ...req.body,
      owner:   req.user.userId,
      storeId: req.body.storeId ?? user?.storeId ?? null,
    });
    return res.json({ success: true, product });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      req.body,
      { new: true }
    );
    if (!product) return res.json({ success: false, message: "Product not found or unauthorized" });
    return res.json({ success: true, product });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const deleteProduct = async (req, res) => {
  try {
    await Product.findOneAndDelete({ _id: req.params.id, owner: req.user.userId });
    return res.json({ success: true, message: "Product deleted" });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ owner: req.user.userId });
    return res.json({ success: true, products });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};
