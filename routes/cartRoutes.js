import express from "express";
import { protect } from "../middleware/AuthMiddleware.js";
import { addToCart , updateCartItem, removeCartItem } from "../controllers/cartcontroller.js";

const router = express.Router();

router.post("/", protect, addToCart);
router.put("/:id", protect, updateCartItem);
router.delete("/:id", protect, removeCartItem);

export default router;
