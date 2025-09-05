import dotenv from "dotenv";
import fetch from "node-fetch"; 
import Product from "./models/Product.js";
import connectDB from "./config/db.js";

dotenv.config();

const importData = async () => {
  try {
    // Connect to DB
    await connectDB();

    // Fetch products from DummyJSON API
    const response = await fetch("https://dummyjson.com/products?limit=100");
    const data = await response.json();

    // Transform data to match Product schema
    const products = data.products.map((p) => ({
      name: p.title,
      price: p.price,
      description: p.description,
      stock: p.stock,
    }));

    // Clear existing products
    await Product.deleteMany();

    // Insert new products
    await Product.insertMany(products);

    console.log("✅ Products imported successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing products:", error.message);
    process.exit(1);
  }
};

importData();
