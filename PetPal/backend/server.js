import express    from "express";
import cors       from "cors";
import dotenv     from "dotenv";
import cookieParser from "cookie-parser";
import connectDB  from "./config/mongodb.js";
import authRoutes    from "./routes/authRoutes.js";
import userRoutes    from "./routes/userRoutes.js";
import petRoutes     from "./routes/petRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import storeRoutes   from "./routes/storeRoutes.js";
import cartRoutes    from "./routes/cartRoutes.js";
import orderRoutes   from "./routes/orderRoutes.js";
import adminRoutes   from "./routes/adminRoutes.js";

dotenv.config();
const app  = express();
const PORT = process.env.PORT || 4000;

connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.get("/", (req, res) => res.json({ message: "PetPal API 🐾", status: "running" }));

app.use("/api/auth",     authRoutes);
app.use("/api/user",     userRoutes);
app.use("/api/pets",     petRoutes);
app.use("/api/products", productRoutes);
app.use("/api/stores",   storeRoutes);
app.use("/api/cart",     cartRoutes);
app.use("/api/orders",   orderRoutes);
app.use("/api/admin",    adminRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
