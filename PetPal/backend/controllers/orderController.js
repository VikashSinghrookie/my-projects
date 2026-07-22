import Order from "../models/orderModel.js";
import Cart from "../models/cartModel.js";

export const placeOrder = async (req, res) => {
  try {
    const { address, paymentMethod = "COD" } = req.body;
    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart || cart.items.length === 0)
      return res.json({ success: false, message: "Cart is empty" });

    const total = cart.items.reduce((s, i) => s + i.price * i.qty, 0);
    const order = await Order.create({
      user: req.user.userId,
      items: cart.items,
      total,
      address,
      paymentMethod,
    });
    await Cart.findOneAndUpdate({ user: req.user.userId }, { items: [] });
    return res.json({ success: true, order });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId }).sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.userId });
    if (!order) return res.json({ success: false, message: "Order not found" });
    return res.json({ success: true, order });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.userId });
    if (!order) return res.json({ success: false, message: "Order not found" });
    if (order.status !== "Processing")
      return res.json({ success: false, message: "Only processing orders can be cancelled" });
    order.status = "Cancelled";
    await order.save();
    return res.json({ success: true, order });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
