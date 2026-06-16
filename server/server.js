const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

const userRoutes = require("./routes/userRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

app.use(cors());
app.use(express.json());

// Debug: log every request
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/complaints", complaintRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Online Complaint Registration Server Running");
});

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/complaintDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = 5000;
app.use((req, res, next) => {
  console.log("REQUEST HIT:", req.method, req.originalUrl);
  next();
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});