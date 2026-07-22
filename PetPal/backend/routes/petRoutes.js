// petRoutes.js
import express from "express";
import { getAllPets, getPetById, createPet, updatePet, deletePet, getMyPets } from "../controllers/petController.js";
import userAuth from "../middleware/userAuth.js";
const r = express.Router();
r.get("/", getAllPets);
r.get("/mine", userAuth, getMyPets);
r.get("/:id", getPetById);
r.post("/", userAuth, createPet);
r.put("/:id", userAuth, updatePet);
r.delete("/:id", userAuth, deletePet);
export default r;
