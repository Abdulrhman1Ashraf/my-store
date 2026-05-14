const express = require("express");
const router = express.Router();

const Product = require("../models/Products");


// ======================================
// CREATE PRODUCT
// ======================================
router.post("/", async (req, res) => {
  try {

    const newProduct = new Product(req.body);

    await newProduct.save();

    res.status(201).json({
      message: "Product created successfully",
      product: newProduct,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
});


// ======================================
// READ ALL PRODUCTS
// ======================================
router.get("/", async (req, res) => {
  try {

    const products = await Product.find();

    res.status(200).json(products);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
});


// ======================================
// UPDATE PRODUCT
// ======================================
router.put("/:id", async (req, res) => {
  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
});


// ======================================
// DELETE PRODUCT
// ======================================
router.delete("/:id", async (req, res) => {
  try {

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product deleted successfully",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
});

module.exports = router;