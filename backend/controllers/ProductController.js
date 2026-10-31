import { v2 as cloudinary } from "cloudinary";
import mongoose from "mongoose";
import productModel from "../models/ProductModel.js";

// Function to add product
const addProduct = async (req, res) => {
  try {
    console.log("Body:", req.body);
    console.log("Files:", req.files);

    const { name, description, price, category, subCategory, bestseller } =
      req.body;

    // Get actual image paths
    const images = Object.values(req.files || {})
      .flat()
      .map((item) => item.path);

    // Upload images to Cloudinary
    const imagesUrl = await Promise.all(
      images.map(async (image) => {
        const result = await cloudinary.uploader.upload(image, {
          resource_type: "image",
        });

        return result.secure_url;
      }),
    );

    // Construct and save product
    const productData = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      bestSeller: bestseller === "true" || bestseller === true,
      image: imagesUrl,
      date: new Date(),
    };

    console.log("Product Data:", productData);

    const product = new productModel(productData);
    await product.save();
    console.log("Saved product:", { ...productData, id: product._id });

    res.status(200).json({
      success: true,
      message: "Product added successfully",
      images: imagesUrl,
    });
  } catch (error) {
    console.error("Error adding product:", error);

    res.status(500).json({
      success: false,
      message: "Error adding product",
      error: error.message,
    });
  }
};

// Function to list all products
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.status(200).json({
      success: true,
      message: "Products listed successfully",
      data: products,
    });
  } catch (error) {
    console.error("Error listing products:", error);

    res.status(500).json({
      success: false,
      message: "Error listing products",
      error: error.message,
    });
  }
};

// Function to remove product
const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id || req.body.id;
    await productModel.findByIdAndDelete(productId);
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting product",
      error: error.message,
    });
  }
};

// Function for single product details
const singleProduct = async (req, res) => {
  try {
    const productId =
      req.params.id || req.body.productId || req.query.productId;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error) {
    console.error("Error fetching single product:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching single product",
      error: error.message,
    });
  }
};

export { addProduct, listProducts, deleteProduct, singleProduct };
