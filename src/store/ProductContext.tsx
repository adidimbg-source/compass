import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { Product } from "../types/Product";

import {
  subscribeToProducts,
  updatePercentage,
  toggleFavorite as toggleFavoriteService,
} from "../services/productService";

type ProductContextType = {
  products: Product[];

  changePercentage: (
    id: number,
    percentage: number,
    user: string
  ) => Promise<void>;

  toggleFavorite: (
    id: number
  ) => Promise<void>;
};

const ProductContext =
  createContext<ProductContextType | null>(null);

export function ProductProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products, setProducts] =
    useState<Product[]>([]);

  useEffect(() => {
    const unsubscribe =
      subscribeToProducts(setProducts);

    return () => unsubscribe();
  }, []);

  async function changePercentage(
    id: number,
    percentage: number,
    user: string
  ) {
    await updatePercentage(
      id,
      percentage,
      user
    );
  }

  async function toggleFavorite(id: number) {
    const product = products.find(
      (p) => p.id === id
    );

    if (!product) return;

    await toggleFavoriteService(
      id,
      !product.favorite
    );
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        changePercentage,
        toggleFavorite,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context =
    useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProducts must be used inside ProductProvider."
    );
  }

  return context;
}