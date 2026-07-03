const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// POST /api/contact - save a new message from the contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email and message are required." });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    const contact = new Contact({ name, email, message });
    await contact.save();

    res.status(201).json({ success: true, message: "Thanks for reaching out! I'll get back to you soon." });
  } catch (err) {
    console.error("Error saving contact message:", err);
    res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
});

// GET /api/contact - view all submitted messages (protected with a simple admin key)
// Visit as: /api/contact?key=YOUR_ADMIN_KEY
router.get("/", async (req, res) => {
  try {
    if (req.query.key !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error("Error fetching contact messages:", err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

module.exports = router;
