import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

import ProductCard from "./ProductCard";
import type { Product } from "../types/Product";

type CategorySectionProps = {
  title: string;
  products: Product[];

  onPercentageChange: (id: number, percentage: number) => void;
  onFavoriteToggle: (id: number) => void;
  onCartToggle: (id: number) => void;
};

export default function CategorySection({
  title,
  products,
  onPercentageChange,
  onFavoriteToggle,
  onCartToggle,
}: CategorySectionProps) {
  const [open, setOpen] = useState(false);

  // Продукти без подкатегория
  const directProducts = products.filter(
    (product) => product.subcategory === null
  );

  // Групиране по подкатегории
  const grouped = products.reduce((acc, product) => {
    if (!product.subcategory) return acc;

    if (!acc[product.subcategory]) {
      acc[product.subcategory] = [];
    }

    acc[product.subcategory].push(product);

    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <section className="mb-8">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-xl font-bold mb-4 hover:text-[#7B3F00] transition"
      >
        {open ? <ChevronDown size={22} /> : <ChevronRight size={22} />}
        {title}
      </button>

      {open && (
        <div className="space-y-6">
          {/* Продукти без подкатегория */}
          {directProducts.length > 0 && (
            <div className="space-y-5">
              {directProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPercentageChange={onPercentageChange}
                  onFavoriteToggle={onFavoriteToggle}
                  onCartToggle={onCartToggle}
                />
              ))}
            </div>
          )}

          {/* Подкатегории */}
          {Object.entries(grouped).map(([subcategory, items]) => (
            <SubcategorySection
              key={subcategory}
              title={subcategory}
              products={items}
              onPercentageChange={onPercentageChange}
              onFavoriteToggle={onFavoriteToggle}
              onCartToggle={onCartToggle}
            />
          ))}
        </div>
      )}
    </section>
  );
}

type SubcategoryProps = {
  title: string;
  products: Product[];

  onPercentageChange: (id: number, percentage: number) => void;
  onFavoriteToggle: (id: number) => void;
  onCartToggle: (id: number) => void;
};

function SubcategorySection({
  title,
  products,
  onPercentageChange,
  onFavoriteToggle,
  onCartToggle,
}: SubcategoryProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="ml-6">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 font-semibold text-lg mb-3 hover:text-[#7B3F00] transition"
      >
        {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        {title}
      </button>

      {open && (
        <div className="space-y-5 ml-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onPercentageChange={onPercentageChange}
              onFavoriteToggle={onFavoriteToggle}
              onCartToggle={onCartToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}