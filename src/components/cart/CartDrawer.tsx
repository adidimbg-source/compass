import {
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";

import { useCart } from "../../store/CartContext";
import { useAuth } from "../../store/AuthContext";
import { useRequests } from "../../store/RequestContext";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({
  open,
  onClose,
}: Props) {
  const {
    cart,
    note,
    setNote,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    totalProducts,
  } = useCart();

  const { user } = useAuth();

  const { createRequest } = useRequests();

  if (!open) return null;

  async function handleSendRequest() {
  console.log("1. Натиснат е бутонът");

  if (!user) {
    console.log("2. Няма user");
    return;
  }

  if (cart.length === 0) {
    console.log("3. Количката е празна");
    return;
  }

  console.log("4. Преди createRequest");

  await createRequest(note, cart);

  console.log("5. След createRequest");

  clearCart();

  onClose();
}

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      <div
        className="
          fixed
          top-0
          right-0
          h-screen
          w-[430px]
          bg-white
          shadow-2xl
          z-50
          flex
          flex-col
        "
      >

        {/* Header */}

        <div className="border-b p-6 flex justify-between items-center">

          <div className="flex items-center gap-3">

            <ShoppingCart size={28} />

            <div>

              <h2 className="text-2xl font-bold">
                Количка
              </h2>

              <p className="text-sm text-gray-500">
                {totalProducts} продукта
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 rounded-full p-2 transition"
          >
            <X size={22} />
          </button>

        </div>

        {/* Products */}

        <div className="flex-1 overflow-y-auto p-6">

          {cart.length === 0 ? (

            <div className="text-center text-gray-500 mt-24">
              Количката е празна.
            </div>

          ) : (

            <div className="space-y-4">

              {cart.map((item) => (

                <div
                  key={item.product.id}
                  className="bg-gray-100 rounded-2xl p-4"
                >

                  <div className="flex justify-between items-center">

                    <div>

                      <h3 className="font-semibold text-lg">
                        {item.product.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {item.product.category}
                      </p>

                    </div>

                    <button
                      onClick={() =>
                        removeItem(item.product.id)
                      }
                      className="text-red-500 hover:scale-110 transition"
                    >
                      <Trash2 size={20} />
                    </button>

                  </div>

                  <div className="flex justify-center items-center gap-5 mt-5">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.product.id)
                      }
                      className="bg-white rounded-xl p-2 shadow hover:bg-gray-200 transition"
                    >
                      <Minus size={18} />
                    </button>

                    <span className="text-2xl font-bold w-10 text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.product.id)
                      }
                      className="bg-white rounded-xl p-2 shadow hover:bg-gray-200 transition"
                    >
                      <Plus size={18} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>
                {/* Footer */}

        <div className="border-t p-6">

          <label className="font-semibold">
            Бележка
          </label>

          <textarea
            rows={4}
            value={note}
            onChange={(e) =>
              setNote(e.target.value)
            }
            placeholder="Добави бележка..."
            className="
              mt-3
              w-full
              border
              rounded-2xl
              p-4
              resize-none
              outline-none
              focus:ring-2
              focus:ring-black
            "
          />

          <button
            onClick={handleSendRequest}
            disabled={cart.length === 0}
            className={`
              mt-6
              w-full
              rounded-2xl
              py-4
              text-lg
              font-semibold
              transition

              ${
                cart.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-800"
              }
            `}
          >
            Изпрати заявка
          </button>

        </div>

      </div>
    </>
  );
}