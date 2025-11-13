// routes/userRouter.js
const express = require("express");
const router = express.Router();
const { getUsers, createUser, createAdmin } = require("../controllers/userController");

// Routes
router.get("/", getUsers);              // GET /api/users
router.post("/", createUser);           // POST /api/users
router.post("/admin", createAdmin);     // POST /api/users/admin

module.exports = router;
