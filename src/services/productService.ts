import {
  collection,
  doc,
  setDoc,
  updateDoc,
  onSnapshot,
  writeBatch,
} from "firebase/firestore";

import { db } from "../lib/firebase";

import type { Product } from "../types/Product";
import type { CartItem } from "../store/CartContext";

const productsCollection = collection(
  db,
  "inventories",
  "bar",
  "products"
);

export function subscribeToProducts(
  callback: (products: Product[]) => void
) {
  return onSnapshot(
    productsCollection,
    (snapshot) => {
      const products = snapshot.docs.map(
        (document) =>
          ({
            id: Number(document.id),
            ...document.data(),
          }) as Product
      );

      callback(products);
    }
  );
}

export async function uploadProduct(
  product: Product
) {
  await setDoc(
    doc(
      db,
      "inventories",
      "bar",
      "products",
      product.id.toString()
    ),
    product
  );
}

export async function updatePercentage(
  id: number,
  percentage: number,
  user: string
) {
  await updateDoc(
    doc(
      db,
      "inventories",
      "bar",
      "products",
      id.toString()
    ),
    {
      percentage,
      updatedBy: user,
      updatedAt: new Date().toLocaleString(
        "bg-BG"
      ),
    }
  );
}

export async function toggleFavorite(
  id: number,
  favorite: boolean
) {
  await updateDoc(
    doc(
      db,
      "inventories",
      "bar",
      "products",
      id.toString()
    ),
    {
      favorite,
    }
  );
}

export async function resetProductsToFull(
  products: CartItem[],
  user: string
) {
  const batch = writeBatch(db);

  const updatedAt = new Date().toLocaleString(
    "bg-BG"
  );

  products.forEach((item) => {
    // Ако продуктът вече е на 100%, не правим излишен запис
    if (item.product.percentage === 100) return;

    const productRef = doc(
      db,
      "inventories",
      "bar",
      "products",
      item.product.id.toString()
    );

    batch.update(productRef, {
      percentage: 100,
      updatedBy: user,
      updatedAt,
    });
  });

  await batch.commit();
}