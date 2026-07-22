/**
 * PetPal Database Seed Script
 * Creates the first admin user and sample data
 *
 * Usage:
 *   node seed.js
 *
 * Or with custom credentials:
 *   ADMIN_EMAIL=me@example.com ADMIN_PASS=secret123 node seed.js
 */

import dotenv  from "dotenv";
import mongoose from "mongoose";
import bcrypt   from "bcryptjs";

dotenv.config();

// ── Models ────────────────────────────────────────────────────────────────────
import User    from "./models/userModel.js";
import Pet     from "./models/petModel.js";
import Product from "./models/productModel.js";

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Connected to MongoDB");

  // ── Admin user ───────────────────────────────────────────────────────────────
  const adminEmail = process.env.ADMIN_EMAIL || "admin@petpal.com";
  const adminPass  = process.env.ADMIN_PASS  || "admin123";

  let admin = await User.findOne({ email: adminEmail });
  if (admin) {
    admin.role              = "admin";
    admin.isAccountVerified = true;
    await admin.save();
    console.log("✅ Admin user updated:", adminEmail);
  } else {
    admin = await User.create({
      name:               "PetPal Admin",
      email:              adminEmail,
      password:           await bcrypt.hash(adminPass, 10),
      role:               "admin",
      isAccountVerified:  true,
    });
    console.log("✅ Admin user created:", adminEmail, "/ password:", adminPass);
  }

  // ── Sample pets ──────────────────────────────────────────────────────────────
  const petCount = await Pet.countDocuments();
  if (petCount === 0) {
    const SAMPLE_PETS = [
      { name: "Mochi",   breed: "Golden Retriever", type: "Dog", age: "2 yrs",    distance: 3,  tag: "Friendly",  gender: "Male",   image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",  location: "Rajpur Road, Dehradun" },
      { name: "Luna",    breed: "Persian Cat",      type: "Cat", age: "1 yr",     distance: 7,  tag: "Calm",      gender: "Female", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop",  location: "Paltan Bazaar, Dehradun" },
      { name: "Biscuit", breed: "Beagle",           type: "Dog", age: "3 yrs",    distance: 12, tag: "Playful",   gender: "Male",   image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&h=300&fit=crop",  location: "Clement Town, Dehradun" },
      { name: "Zara",    breed: "Siamese Cat",      type: "Cat", age: "4 yrs",    distance: 18, tag: "Loving",    gender: "Female", image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",  location: "Race Course, Dehradun" },
      { name: "Bruno",   breed: "Labrador",         type: "Dog", age: "1.5 yrs",  distance: 22, tag: "Energetic", gender: "Male",   image: "https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=400&h=300&fit=crop",  location: "Vasant Vihar, Dehradun" },
      { name: "Nala",    breed: "Tabby Cat",        type: "Cat", age: "2 yrs",    distance: 30, tag: "Curious",   gender: "Female", image: "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&h=300&fit=crop",  location: "Jakhan, Dehradun" },
      { name: "Rocky",   breed: "Pomeranian",       type: "Dog", age: "8 months", distance: 5,  tag: "Featured",  gender: "Male",   image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",  location: "Ballupur, Dehradun" },
      { name: "Bella",   breed: "Ragdoll Cat",      type: "Cat", age: "3 yrs",    distance: 9,  tag: "New",       gender: "Female", image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=300&fit=crop",  location: "ISBT, Dehradun" },
      { name: "Max",     breed: "Husky",            type: "Dog", age: "2 yrs",    distance: 15, tag: "Urgent",    gender: "Male",   image: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400&h=300&fit=crop", location: "Prem Nagar, Dehradun" },
    ];
    for (const p of SAMPLE_PETS) {
      await Pet.create({ ...p, owner: admin._id, isAvailable: true });
    }
    console.log(`✅ ${SAMPLE_PETS.length} sample pets created`);
  } else {
    console.log(`ℹ️  Pets already exist (${petCount}), skipping`);
  }

  // ── Sample products ──────────────────────────────────────────────────────────
  const prodCount = await Product.countDocuments();
  if (prodCount === 0) {
    const SAMPLE_PRODUCTS = [
      { name: "Grain-Free Dog Food",     price: 899,  originalPrice: 1199, category: "food",        stock: 50, rating: 4.8, badge: "Best Seller", image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300&h=300&fit=crop" },
      { name: "Interactive Cat Toy",     price: 349,  originalPrice: null, category: "toys",        stock: 30, rating: 4.6, badge: "New",         image: "https://images.unsplash.com/photo-1615789591457-74a63395c990?w=300&h=300&fit=crop" },
      { name: "Orthopedic Pet Bed",      price: 1299, originalPrice: 1799, category: "beds",        stock: 15, rating: 4.9, badge: "Top Rated",   image: "https://images.unsplash.com/photo-1601174465223-f7c13ac86a6d?w=300&h=300&fit=crop" },
      { name: "Chew Rope Bundle",        price: 199,  originalPrice: 249,  category: "toys",        stock: 100,rating: 4.5, badge: null,          image: "https://images.unsplash.com/photo-1601758003122-58e5e7f9f43f?w=300&h=300&fit=crop" },
      { name: "Flea & Tick Drops",       price: 349,  originalPrice: 449,  category: "health",      stock: 40, rating: 4.6, badge: "Popular",     image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
      { name: "Grooming Brush Set",      price: 449,  originalPrice: null, category: "grooming",    stock: 25, rating: 4.7, badge: "New",         image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=300&fit=crop" },
      { name: "Pedigree Chicken Food",   price: 499,  originalPrice: 650,  category: "food",        stock: 60, rating: 4.5, badge: null,          image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=300&h=300&fit=crop" },
      { name: "Cat Carrier Bag",         price: 799,  originalPrice: 999,  category: "accessories", stock: 20, rating: 4.4, badge: null,          image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=300&h=300&fit=crop" },
    ];
    for (const p of SAMPLE_PRODUCTS) {
      await Product.create({ ...p, owner: admin._id, isActive: true, description: `Premium ${p.name} for your pet.` });
    }
    console.log(`✅ ${SAMPLE_PRODUCTS.length} sample products created`);
  } else {
    console.log(`ℹ️  Products already exist (${prodCount}), skipping`);
  }

  console.log("\n🎉 Seed complete!");
  console.log("─────────────────────────────────────");
  console.log(`Admin email:    ${adminEmail}`);
  console.log(`Admin password: ${adminPass}`);
  console.log(`Admin panel:    http://localhost:5173/admin`);
  console.log("─────────────────────────────────────");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
