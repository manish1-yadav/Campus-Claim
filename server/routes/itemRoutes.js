const express = require("express");
const router = express.Router();
const { getApprovedItems, addItem, getMyItems, getUserItems, updateItemStatus, claimItem } = require("../controllers/itemController");
const { auth } = require("../middleware/auth");
const { upload } = require("../middleware/upload");

router.get("/", getApprovedItems);
router.get("/my-items", auth, getMyItems);
router.get("/user/:userId", getUserItems);
router.post("/", auth, upload.single("image"), addItem);
router.put("/:id/status", auth, updateItemStatus);
router.post("/:id/claim", auth, claimItem);

module.exports = router;


