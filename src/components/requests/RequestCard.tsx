import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock3,
  CookingPot,
  Martini,
} from "lucide-react";

import type { InventoryRequest } from "../../types/Request";
import { useRequests } from "../../store/RequestContext";

type Props = {
  request: InventoryRequest;
};

export default function RequestCard({
  request,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  const {
    acceptRequest,
    deliverRequest,
  } = useRequests();

  function getStatus() {
    switch (request.status) {
      case "pending":
        return {
          color: "bg-red-500",
          border: "border-l-red-500",
          text: "Изчаква приемане",
        };

      case "accepted":
        return {
          color: "bg-orange-500",
          border: "border-l-orange-500",
          text: "Изчаква доставка",
        };

      case "delivered":
        return {
          color: "bg-green-500",
          border: "border-l-green-500",
          text: "Доставена",
        };
    }
  }

  const status = getStatus();

  const totalProducts = request.products.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div
      className={`
        bg-white
        rounded-3xl
        shadow-md
        border-l-8
        ${status.border}
        overflow-hidden
        transition-all
        duration-300
      `}
    >
      <button
        onClick={() =>
          setExpanded(!expanded)
        }
        className="
          w-full
          text-left
          p-6
        "
      >
        <div className="flex justify-between">

          <div>

            <div className="flex items-center gap-3">

              <div
                className={`
                  w-3
                  h-3
                  rounded-full
                  ${status.color}
                `}
              />

              <span className="font-semibold text-sm">
                {status.text}
              </span>

            </div>

            <div className="flex items-center gap-3 mt-5">

              {request.inventory === "Бар" ? (
                <Martini
                  size={22}
                  className="text-[#7B3F00]"
                />
              ) : (
                <CookingPot
                  size={22}
                  className="text-[#7B3F00]"
                />
              )}

              <h2 className="text-2xl font-bold">
                {request.inventory}
              </h2>

            </div>

            <p className="text-gray-500 mt-2">
              {request.number}
            </p>

          </div>

          <div className="text-right">

            <div className="flex items-center justify-end gap-2 text-gray-500">

              <Clock3 size={16} />

              <span>
                {request.createdAt}
              </span>

            </div>

            <div className="mt-5 font-semibold">
              🛒 {totalProducts} продукта
            </div>

            <div className="mt-5">

              {expanded ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}

            </div>

          </div>

        </div>
      </button>

      {expanded && (

  <div className="border-t px-6 pb-6">

    <div className="mt-6">

            <h3 className="font-semibold text-lg mb-4">
              Продукти
            </h3>

            <div className="space-y-3">

              {request.products.map((item) => (
                <div
                  key={item.product.id}
                  className="
                    flex
                    justify-between
                    items-center
                    bg-gray-100
                    rounded-2xl
                    px-4
                    py-3
                  "
                >
                  <span className="font-medium">
                    {item.product.name}
                  </span>

                  <span className="font-bold">
                    ×{item.quantity}
                  </span>
                </div>
              ))}

            </div>

          </div>
          {request.note && (
            <div className="mt-6">

              <h3 className="font-semibold text-lg mb-3">
                📝 Бележка
              </h3>

              <div
                className="
                  bg-yellow-50
                  border
                  border-yellow-200
                  rounded-2xl
                  p-4
                  text-gray-700
                "
              >
                {request.note}
              </div>

            </div>
          )}

          <div
            className="
              mt-6
              pt-5
              border-t
              text-sm
              text-gray-500
              flex
              justify-between
              items-center
            "
          >
            <span>
              👤 {request.employee}
            </span>

            <span>
              🕒 {request.createdAt}
            </span>
          </div>

          <div className="mt-6">

            {request.status === "pending" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    acceptRequest(request.id);
                  }}
                  className="
  w-full
  rounded-2xl
  py-4
  bg-black
  text-white
  font-semibold
  hover:bg-gray-800
  transition
"
                >
                  Приемам заявката
                </button>
              )}

            {request.status === "accepted" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deliverRequest(request.id);
                  }}
                  className="
  w-full
  rounded-2xl
  py-4
  bg-black
  text-white
  font-semibold
  hover:bg-gray-800
  transition
"
                >
                  <div className="flex justify-center items-center gap-2">
                    <CheckCircle2 size={20} />
                    Доставена
                  </div>
                </button>
              )}

            {request.status === "delivered" && (
              <div
                className="
                  w-full
                  rounded-2xl
                  py-4
                  bg-green-100
                  text-green-700
                  text-center
                  font-semibold
                "
              >
                ✅ Доставена
              </div>
            )}

          </div>

        </div>

      )}

    </div>
  );
}