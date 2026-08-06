import { products } from "../data/products";
import { uploadProduct } from "../services/productService";

export async function uploadProducts() {
  try {
    console.log("🚀 Започва качване...");

    for (const product of products) {
      console.log("Качва се:", product.name);

      await uploadProduct(product);
    }

    console.log(`✅ Качени са ${products.length} продукта.`);
  } catch (error) {
    console.error("❌ Грешка:", error);
  }
}