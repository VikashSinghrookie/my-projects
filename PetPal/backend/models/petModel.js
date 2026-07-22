import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    breed: { type: String, required: true },
    type: { type: String, enum: ["Dog", "Cat", "Bird", "Other"], required: true },
    age: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female"], default: "Male" },
    weight: { type: String, default: "" },
    color: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    images: [{ type: String }],
    tag: { type: String, default: "" },
    distance: { type: Number, default: 0 },
    location: { type: String, default: "" },
    isAvailable: { type: Boolean, default: true },
    vaccinated: { type: Boolean, default: false },
    neutered: { type: Boolean, default: false },
    traits: [{ type: String }],
    storeId: { type: mongoose.Schema.Types.ObjectId, ref: "Store", default: null },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Pet || mongoose.model("Pet", petSchema);
