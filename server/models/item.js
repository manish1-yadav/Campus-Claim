const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  kind: {
    type: String,
    enum: ["Lost", "Found"],
    required: true
  },
  category: {
    type: String,
    enum: ["ID Card", "Book", "Notebook", "Gadget", "Other"],
    default: "Other"
  },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  approvedAt: { type: Date, default: null },
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  claimedAt: { type: Date, default: null }
}, { timestamps: true });

// Optional URL/path to uploaded image
itemSchema.add({
  imageUrl: { type: String, default: "" }
});

module.exports = mongoose.model("Item", itemSchema);


