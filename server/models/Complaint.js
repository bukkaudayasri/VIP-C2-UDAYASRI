const mongoose = require("mongoose");

const ComplaintSchema = new mongoose.Schema(
  {
    complaintId: String,
    title: String,
    description: String,
    category: String,
    priority: {
      type: String,
      default: "Medium",
    },
    status: {
  type: String,
  enum: ["Pending", "In Progress", "Resolved"],
  default: "Pending",
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", ComplaintSchema);