export interface FirebaseUser {
  id: string;

  name: string;

  role: "manager" | "employee";

  inventories: string[];

  active: boolean;
}