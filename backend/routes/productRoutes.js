import express from "express";
import {
  getAllProducts,
  createProducts,
  updateProduct,
} from "../controller/productController.js";
const router = express.Router();

// Routes
router.route("/products").get(getAllProducts).post(createProducts);
router.route("/product/:id").put(updateProduct);

export default router;
