import {
  useEffect,
  useState,
} from "react";

import { ClipboardList } from "lucide-react";

import { useRequests } from "../../store/RequestContext";
import RequestCard from "./RequestCard";

// Засега 1 минута за тест
const DELIVERED_VISIBLE_TIME =
 10 * 60 * 1000;

export default function RequestList() {
  const { requests } = useRequests();

  const [now, setNow] = useState(
    Date.now()
  );

  useEffect(() => {
    const interval = window.setInterval(
      () => {
        setNow(Date.now());
      },
      1000
    );

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const activeRequests = requests.filter(
    (request) => {
      // Недоставените винаги са активни
      if (request.status !== "delivered") {
        return true;
      }

      // За стари заявки, които нямат deliveredAt
      if (!request.deliveredAt) {
        return false;
      }

      // Доставените остават видими 1 минута
      return (
        now - request.deliveredAt <
        DELIVERED_VISIBLE_TIME
      );
    }
  );

  if (activeRequests.length === 0) {
    return null;
  }

  return (
    <section className="mb-10">
      <div className="flex items-center gap-3 mb-5">
        <ClipboardList
          size={28}
          className="text-[#7B3F00]"
        />

        <h2 className="text-2xl font-bold">
          Активни заявки
        </h2>

        <div
          className="
            bg-red-500
            text-white
            text-sm
            font-bold
            rounded-full
            min-w-[28px]
            h-7
            flex
            items-center
            justify-center
            px-2
          "
        >
          {activeRequests.length}
        </div>
      </div>

      <div className="space-y-5">
        {activeRequests.map((request) => (
          <RequestCard
            key={request.id}
            request={request}
          />
        ))}
      </div>
    </section>
  );
}