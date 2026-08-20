const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const seedAdmin = require("./utils/seedAdmin");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const listingRoutes = require("./routes/listingRoutes");
const equipmentRoutes = require("./routes/equipmentRoutes");
const orderRoutes = require("./routes/orderRoutes");
const settingsRoutes = require("./routes/settingsRoutes");

const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// ================== Connect Database ==================

connectDB().then(() => seedAdmin());

// ================== Middlewares ==================

app.use(express.json());
app.use(cors());

// Request Logger Middleware
app.use((req, res, next) => {
    console.log("=================================");
    console.log("Method :", req.method);
    console.log("Route  :", req.url);
    console.log("=================================");
    next();
});

// Serve uploaded files (profile photos / documents) if any are added
app.use("/uploads", express.static("uploads"));

// ================== Routes ==================

app.use("/", authRoutes);
app.use("/", userRoutes);
app.use("/admin", adminRoutes);
app.use("/", listingRoutes);
app.use("/", equipmentRoutes);
app.use("/", orderRoutes);
app.use("/", settingsRoutes);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use(notFound);
app.use(errorHandler);

// ================== Server ==================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
