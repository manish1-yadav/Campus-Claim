// controllers/userController.js
const User = require("../models/user");
const bcrypt = require("bcryptjs");

// GET all users (optional)
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); 
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE a new user (register)
const createUser = async (req, res) => {
  const { name, email, password, adminCode } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Determine role: allow admin when adminCode matches env
    const providedCode = (adminCode || "").trim();
    const envCodeRaw = process.env.ADMIN_CODE;
    const envCode = envCodeRaw ? envCodeRaw.trim() : "";
    const role =
      providedCode && envCode && providedCode === envCode
        ? "admin"
        : "user";

    // Create user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE an admin user via dedicated endpoint
const createAdmin = async (req, res) => {
  const { name, email, password, adminCode } = req.body;
  try {
    const providedCode = (adminCode || "").trim();
    const envCodeRaw = process.env.ADMIN_CODE;
    const envCode = envCodeRaw ? envCodeRaw.trim() : "admin123";
    const usingDefault = !envCodeRaw;
    if (usingDefault) {
      console.warn("ADMIN_CODE not set. Using default admin code 'admin123'. Set ADMIN_CODE in server/.env for production.");
    }
    if (providedCode !== envCode) {
      return res.status(403).json({ message: "Invalid admin code" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const adminUser = new User({ name, email, password: hashedPassword, role: "admin" });
    await adminUser.save();
    res.status(201).json({ message: "Admin registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
  
};

module.exports = { getUsers, createUser, createAdmin };
