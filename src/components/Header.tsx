import { useState } from "react";
import { Menu, ShoppingCart, User } from "lucide-react";

import Sidebar from "./Sidebar";
import CartDrawer from "./cart/CartDrawer";

import { useCart } from "../store/CartContext";

type HeaderProps = {
  user: string;
  inventory: string;
};

export default function Header({
  user,
  inventory,
}: HeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const { totalProducts } = useCart();

  return (
    <>
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />

      <header className="bg-white shadow-sm px-6 py-5 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="hover:scale-110 transition"
          >
            <Menu
              size={30}
              className="text-[#7B3F00]"
            />
          </button>

          <div>
            <h1 className="text-2xl font-bold">
              {inventory}
            </h1>

            <div className="flex items-center gap-2 text-gray-600 mt-1">
              <User size={16} />

              <span>{user}</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setCartOpen(true)}
          className="relative"
        >
          <ShoppingCart
            size={30}
            className="text-[#7B3F00] hover:scale-110 transition"
          />

          {totalProducts > 0 && (
            <span
              className="
                absolute
                -top-2
                -right-2
                bg-red-500
                text-white
                text-xs
                font-bold
                rounded-full
                min-w-[20px]
                h-5
                px-1
                flex
                items-center
                justify-center
              "
            >
              {totalProducts}
            </span>
          )}
        </button>
      </header>
    </>
  );
}