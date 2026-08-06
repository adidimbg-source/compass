import { useNavigate } from "react-router-dom";
import {
  CookingPot,
  Martini,
  ChevronRight,
} from "lucide-react";

import logo from "../assets/logo.png";

import { useAuth } from "../store/AuthContext";

export default function SelectInventoryPage() {
  const navigate = useNavigate();

  const {
    user,
    setInventory,
  } = useAuth();

  const inventories =
  user?.inventories.map((inventory) => ({
    name: inventory,

    icon:
      inventory === "Бар" ? (
        <Martini size={26} />
      ) : (
        <CookingPot size={26} />
      ),
  })) ?? [];

  function handleSelectInventory(
    inventory: "Бар" | "Кухня"
  ) {
    setInventory(inventory);

    navigate("/inventory");
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        <div className="flex justify-center mb-10">
          <img
            src={logo}
            alt="Compass"
            className="w-64"
          />
        </div>

        <p className="text-center text-gray-500 text-lg mb-2">
          Здравей,
        </p>

        <h1 className="text-center text-3xl font-bold mb-8">
          {user?.name}
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Изберете инвентар
        </p>

        <div className="space-y-5">

          {inventories.map((inventory) => (
            <button
              key={inventory.name}
              onClick={() =>
                handleSelectInventory(
                  inventory.name
                )
              }
              className="
                w-full
                bg-white
                rounded-3xl
                px-6
                py-6
                flex
                justify-between
                items-center
                shadow-md
                hover:shadow-xl
                hover:-translate-y-1
                active:scale-95
                transition-all
                duration-300
              "
            >
              <div className="flex items-center gap-5">

                <div className="bg-gray-100 rounded-full p-3">
                  {inventory.icon}
                </div>

                <span className="text-2xl font-semibold">
                  {inventory.name}
                </span>

              </div>

              <ChevronRight size={28} />

            </button>
          ))}

        </div>

      </div>
    </div>  
  );
}