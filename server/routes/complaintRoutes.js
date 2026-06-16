const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaints,
  updateComplaint,
  deleteComplaint,
} = require("../controllers/complaintController");

router.post("/", createComplaint);
router.get("/", getComplaints);
router.put("/test", (req, res) => {
  res.json({ message: "PUT route working" });
});
router.put("/:id", updateComplaint);
router.delete("/:id", deleteComplaint);
console.log("complaint Routes Loaded");

module.exports = router;