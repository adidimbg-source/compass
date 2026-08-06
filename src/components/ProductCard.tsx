import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";

import type { Product } from "../types/Product";
import ProgressBar from "./ProgressBar";

import { useCart } from "../store/CartContext";

type Props = {
  product: Product;
  onPercentageChange: (id: number, percentage: number) => void;
  onFavoriteToggle: (id: number) => void;

  // Временно го оставяме,
  // след малко ще го изтрием напълно.
  onCartToggle: (id: number) => void;
};

export default function ProductCard({
  product,
  onPercentageChange,
  onFavoriteToggle,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  const { addProduct } = useCart();

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="
        bg-white
        rounded-[28px]
        p-6
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        cursor-pointer
      "
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-semibold">
            {product.name}
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            {product.category}
          </p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(product.id);
          }}
          className="
            p-2
            rounded-full
            hover:bg-gray-100
            transition
          "
        >
          <Heart
            size={22}
            className={
              product.favorite
                ? "fill-red-500 text-red-500"
                : "text-gray-400"
            }
          />
        </button>
      </div>

      <ProgressBar percentage={product.percentage} />

      <div className="flex justify-between mt-3 text-sm">
        <span className="font-semibold">
          {product.percentage}%
        </span>

        <span className="text-gray-500">
          {product.updatedBy} • {product.updatedAt}
        </span>
      </div>

      {expanded && (
        <div className="mt-6 border-t border-gray-200 pt-5">

          <div className="grid grid-cols-4 gap-3">
            {[100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0].map((value) => (
              <button
                key={value}
                onClick={(e) => {
                  e.stopPropagation();
                  onPercentageChange(product.id, value);
                  setExpanded(false);
                }}
                className={`
                  rounded-xl
                  py-2
                  font-semibold
                  transition

                  ${
                    product.percentage === value
                      ? "bg-black text-white"
                      : "bg-gray-100 hover:bg-black hover:text-white"
                  }
                `}
              >
                {value}%
              </button>
            ))}
          </div>

          <div className="mt-6">

            <button
              onClick={(e) => {
                e.stopPropagation();
                addProduct(product);
              }}
              className="
                w-full
                rounded-2xl
                py-3
                bg-black
                text-white
                flex
                justify-center
                items-center
                gap-3
                hover:bg-gray-800
                transition
              "
            >
              <ShoppingCart size={22} />

              Добави в количката
            </button>

          </div>

        </div>
      )}
    </div>
  );
}