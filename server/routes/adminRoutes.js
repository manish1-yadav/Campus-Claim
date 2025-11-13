const express = require("express");
const router = express.Router();
const { getAllItems, approveItem, rejectItem } = require("../controllers/adminController");
const { auth, requireAdmin } = require("../middleware/auth");

router.get("/items", auth, requireAdmin, getAllItems);
router.put("/approve/:id", auth, requireAdmin, approveItem);
router.put("/reject/:id", auth, requireAdmin, rejectItem);

module.exports = router;


