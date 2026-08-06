import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import { resetProductsToFull } from "../services/productService";
import { useAuth } from "./AuthContext";
import type { CartItem } from "./CartContext";
import type { InventoryRequest } from "../types/Request";

import {
  subscribeToRequests,
  createRequest as createRequestService,
  acceptRequest as acceptRequestService,
  deliverRequest as deliverRequestService,
} from "../services/requestService";

type RequestContextType = {
  requests: InventoryRequest[];

  createRequest: (
    note: string,
    products: CartItem[]
  ) => Promise<void>;

  acceptRequest: (
    id: string
  ) => Promise<void>;

  deliverRequest: (
    id: string
  ) => Promise<void>;
};

const RequestContext =
  createContext<RequestContextType | null>(null);

export function RequestProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [requests, setRequests] =
    useState<InventoryRequest[]>([]);

  const { user } = useAuth();

  useEffect(() => {
    const unsubscribe =
      subscribeToRequests(setRequests);

    return () => unsubscribe();
  }, []);

  async function createRequest(
    note: string,
    products: CartItem[]
  ) {
    if (!user) return;

    const request: InventoryRequest = {
      id: "",

      number: `REQ-${String(
        requests.length + 1
      ).padStart(6, "0")}`,

      employee: user.name,

      inventory: user.inventory,

      createdAt: new Date().toLocaleTimeString(
        "bg-BG",
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      ),

      note,

      status: "pending",

      deliveredAt: null,

      products: products.map((item) => ({
        ...item,
      })),
    };

    await createRequestService(request);
  }

  async function acceptRequest(
    id: string
  ) {
    await acceptRequestService(id);
  }

  async function deliverRequest(
    id: string
  ) {
    if (!user) return;

    const request = requests.find(
      (request) => request.id === id
    );

    if (!request) return;

    await deliverRequestService(id);

    await resetProductsToFull(
      request.products,
      user.name
    );
  }

  return (
    <RequestContext.Provider
      value={{
        requests,
        createRequest,
        acceptRequest,
        deliverRequest,
      }}
    >
      {children}
    </RequestContext.Provider>
  );
}

export function useRequests() {
  const context =
    useContext(RequestContext);

  if (!context) {
    throw new Error(
      "useRequests must be used inside RequestProvider."
    );
  }

  return context;
}