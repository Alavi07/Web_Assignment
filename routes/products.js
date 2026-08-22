const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("Product received:", req.body);
    const product = new Product({
      name: req.body.name,
      category: req.body.category,
      price: req.body.price,
      quantity: req.body.quantity
    });
    const savedProduct = await product.save();
    console.log("Product saved:", savedProduct);
    res.status(201).json(savedProduct);

  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);

    res.status(400).json({
      message: error.message
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);

  } catch (error) {
    res.status(500).json({
      message: "Failed to get products"
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({
      message: "Invalid product ID"
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        quantity: req.body.quantity
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update product"
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    res.json({
      message: "Product deleted successfully"
    });

  } 
  catch (error) {
    res.status(400).json({
      message: "Failed to delete product"
    });
  }
});

module.exports = router;