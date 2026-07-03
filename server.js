require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const contactRoutes = require("./routes/Contact");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the existing frontend (about.html, contact.html, frontend.html, project.html, etc.)
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/contact", contactRoutes);

// Default route -> your homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "frontend.html"));
});

// Connect to MongoDB, then start the server
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
