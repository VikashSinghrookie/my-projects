import Pet  from "../models/petModel.js";
import User from "../models/userModel.js";

export const getAllPets = async (req, res) => {
  try {
    const { type, search, sort = "distance", page = 1, limit = 9 } = req.query;
    const query = { isAvailable: true };
    if (type && type !== "All") query.type = type;
    if (search) query.$or = [
      { name:  { $regex: search, $options: "i" } },
      { breed: { $regex: search, $options: "i" } },
    ];
    const sortObj = sort === "distance" ? { distance: 1 } : { createdAt: -1 };
    const total = await Pet.countDocuments(query);
    const pets  = await Pet.find(query).sort(sortObj).skip((page - 1) * limit).limit(Number(limit));
    return res.json({ success: true, pets, total, pages: Math.ceil(total / limit) });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id).populate("owner", "name email");
    if (!pet) return res.json({ success: false, message: "Pet not found" });
    return res.json({ success: true, pet });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const createPet = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("storeId");
    const pet  = await Pet.create({
      ...req.body,
      owner:   req.user.userId,
      storeId: req.body.storeId ?? user?.storeId ?? null,
    });
    return res.json({ success: true, pet });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      req.body,
      { new: true }
    );
    if (!pet) return res.json({ success: false, message: "Pet not found or unauthorized" });
    return res.json({ success: true, pet });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const deletePet = async (req, res) => {
  try {
    await Pet.findOneAndDelete({ _id: req.params.id, owner: req.user.userId });
    return res.json({ success: true, message: "Pet removed" });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};

export const getMyPets = async (req, res) => {
  try {
    const pets = await Pet.find({ owner: req.user.userId });
    return res.json({ success: true, pets });
  } catch (e) { return res.json({ success: false, message: e.message }); }
};
