import type { CartItem } from "../store/CartContext";

export type RequestStatus =
  | "pending"
  | "accepted"
  | "delivered";

export interface InventoryRequest {
  id: string;

  number: string;

  employee: string;

  inventory: string;

  createdAt: string;

  note: string;

  status: RequestStatus;

  deliveredAt: number | null;

  products: CartItem[];
}