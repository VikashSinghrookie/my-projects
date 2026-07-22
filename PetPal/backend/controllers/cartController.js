import Cart    from "../models/cartModel.js";
import Product from "../models/productModel.js";

const POPULATE = "items.product";
const FIELDS   = "name price image stock isActive";

const getPopulatedCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate(POPULATE, FIELDS);
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
};

export const getCart = async (req, res) => {
  try {
    const cart = await getPopulatedCart(req.user.userId);
    return res.json({ success: true, cart });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, qty = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product || !product.isActive) return res.json({ success: false, message: "Product not found" });

    let cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) cart = await Cart.create({ user: req.user.userId, items: [] });

    const idx = cart.items.findIndex((i) => i.product.toString() === productId);
    if (idx > -1) {
      cart.items[idx].qty = Math.min(cart.items[idx].qty + qty, product.stock || 99);
    } else {
      cart.items.push({ product: productId, name: product.name, price: product.price, image: product.image, qty });
    }
    await cart.save();
    const populated = await Cart.findById(cart._id).populate(POPULATE, FIELDS);
    return res.json({ success: true, cart: populated });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const updateCartItem = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    let cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) return res.json({ success: false, message: "Cart not found" });

    if (qty <= 0) {
      cart.items = cart.items.filter((i) => i.product.toString() !== productId);
    } else {
      const idx = cart.items.findIndex((i) => i.product.toString() === productId);
      if (idx > -1) cart.items[idx].qty = qty;
    }
    await cart.save();
    const populated = await Cart.findById(cart._id).populate(POPULATE, FIELDS);
    return res.json({ success: true, cart: populated });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const removeFromCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) return res.json({ success: false, message: "Cart not found" });
    cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
    await cart.save();
    const populated = await Cart.findById(cart._id).populate(POPULATE, FIELDS);
    return res.json({ success: true, cart: populated });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user.userId }, { items: [] });
    return res.json({ success: true, message: "Cart cleared" });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};
