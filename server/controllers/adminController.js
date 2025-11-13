const Item = require("../models/item");

const getAllItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const approveItem = async (req, res) => {
  const { id } = req.params;
  try {
    const item = await Item.findByIdAndUpdate(
      id,
      { status: "approved", approvedAt: new Date() },
      { new: true }
    )
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const rejectItem = async (req, res) => {
  const { id } = req.params;
  try {
    const item = await Item.findByIdAndUpdate(
      id,
      { status: "rejected" },
      { new: true }
    )
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAllItems, approveItem, rejectItem };


