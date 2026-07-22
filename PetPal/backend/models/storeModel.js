import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    category: { type: String, default: "other" },
    location: { type: String, default: "" },
    address: { type: String, default: "" },
    phone: { type: String, default: "" },
    hours: { type: String, default: "9 AM – 9 PM" },
    bannerImage: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    distance: { type: Number, default: 0 },
    isOpen: { type: Boolean, default: true },
    isApproved: { type: Boolean, default: false },
    tags: [{ type: String }],
    services: [{ icon: String, label: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Store || mongoose.model("Store", storeSchema);
