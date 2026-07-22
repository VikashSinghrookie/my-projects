import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    originalPrice: { type: Number, default: null },
    category: {
      type: String,
      enum: ["food", "toys", "accessories", "grooming", "health", "beds", "clothes", "treats", "other"],
      required: true,
    },
    image: { type: String, default: "" },
    images: [{ type: String }],
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },
    badge: { type: String, default: null },
    tags: [{ type: String }],
    storeId: { type: mongoose.Schema.Types.ObjectId, ref: "Store", default: null },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", productSchema);
