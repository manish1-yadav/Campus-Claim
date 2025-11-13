const Item = require("../models/item");

const allowedCategories = ["ID Card", "Book", "Notebook", "Gadget", "Other"];
const allowedKinds = ["Lost", "Found"];

const getApprovedItems = async (req, res) => {
  try {
    const { category, kind } = req.query;
    // Show both pending and approved items (exclude rejected)
    const query = { status: { $in: ["pending", "approved"] } };
    if (category) {
      if (!allowedCategories.includes(category)) {
        return res.status(400).json({ message: "Invalid category" });
      }
      query.category = category;
    }
    if (kind) {
      if (!allowedKinds.includes(kind)) {
        return res.status(400).json({ message: "Invalid kind" });
      }
      query.kind = kind;
    }

    const items = await Item.find(query)
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addItem = async (req, res) => {
  const { title, description, category, kind } = req.body;
  try {
    if (!title) return res.status(400).json({ message: "Title is required" });
    if (!kind || !allowedKinds.includes(kind)) {
      return res.status(400).json({ message: "Kind must be 'Lost' or 'Found'" });
    }
    if (category && !allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const normalizedTitle = title.trim();
    const prefixedTitle = (/^(Lost|Found)\s*:/i).test(normalizedTitle)
      ? normalizedTitle
      : `${kind}: ${normalizedTitle}`;

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const item = await Item.create({
      title: prefixedTitle,
      description: description || "",
      category: category || "Other",
      kind,
      imageUrl,
      createdBy: req.user.userId
    });
    
    // Populate createdBy before returning
    await item.populate("createdBy", "name email");
    
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ createdBy: req.user.userId })
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUserItems = async (req, res) => {
  try {
    const { userId } = req.params;
    const items = await Item.find({ createdBy: userId })
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateItemStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowedStatuses = ["pending", "approved", "rejected"];
  
  try {
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    
    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    
    // Check if user owns the item or is admin
    const isOwner = item.createdBy.toString() === req.user.userId;
    const isAdmin = req.user.role === "admin";
    
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not authorized to update this item" });
    }
    
    // Admins can set any status, users can only set to pending
    if (!isAdmin && status !== "pending") {
      return res.status(403).json({ message: "Users can only set status to pending" });
    }
    
    item.status = status;
    if (status === "approved") {
      item.approvedAt = new Date();
    }
    await item.save();
    
    // Populate fields before returning
    await item.populate("createdBy", "name email");
    await item.populate("claimedBy", "name email");
    
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const claimItem = async (req, res) => {
  const { id } = req.params;
  
  try {
    const item = await Item.findById(id)
      .populate("createdBy", "name email")
      .populate("claimedBy", "name email");
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    
    // Check if item is approved
    if (item.status !== "approved") {
      return res.status(400).json({ message: "Item must be approved before claiming" });
    }
    
    // Check if already claimed
    if (item.claimedBy) {
      return res.status(400).json({ message: "Item has already been claimed" });
    }
    
    // Check if user is trying to claim their own item
    if (item.createdBy && item.createdBy._id.toString() === req.user.userId) {
      return res.status(400).json({ message: "You cannot claim your own item" });
    }
    
    // Claim the item
    item.claimedBy = req.user.userId;
    item.claimedAt = new Date();
    await item.save();
    
    // Populate the claimedBy and createdBy fields for response
    await item.populate("claimedBy", "name email");
    await item.populate("createdBy", "name email");
    
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getApprovedItems, addItem, getMyItems, getUserItems, updateItemStatus, claimItem };


 