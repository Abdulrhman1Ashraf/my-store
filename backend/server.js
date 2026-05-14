const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");

const app = express();


// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());


// ===============================
// ROUTES
// ===============================
app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);


// ===============================
// CONNECT TO MONGODB
// ===============================
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅");
  })
  .catch((err) => {
    console.log("MongoDB error:", err);
  });


// ===============================
// TEST ROUTE
// ===============================
app.get("/", (req, res) => {
  res.send("Backend + MongoDB running 🚀");
});


// ===============================
// SERVER
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});