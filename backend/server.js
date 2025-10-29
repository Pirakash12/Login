const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config(); // read .env file

const authRoutes = require("./routes/auth");

const app = express();

// middlewares
app.use(cors({
    origin: "http://localhost:5173", // frontend address (Vite)
    credentials: true,
}));
app.use(express.json()); // so we can read req.body JSON

// routes
app.use("/api/auth", authRoutes);

// server + DB connect
const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected");
        app.listen(PORT, () => {
            console.log(`✅ Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ DB connection error:", err);
    });
