import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type UserRole = "employee" | "manager";

export type InventoryType =
  | "Бар"
  | "Кухня";

export interface CurrentUser {
  id: string;

  name: string;

  role: UserRole;

  inventories: InventoryType[];

  inventory: InventoryType;

  active: boolean;
}

type AuthContextType = {
  user: CurrentUser | null;

  login: (user: CurrentUser) => void;

  setInventory: (
    inventory: InventoryType
  ) => void;

  logout: () => void;
};

const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<CurrentUser | null>(null);

  function login(user: CurrentUser) {
    setUser(user);
  }

  function setInventory(
    inventory: InventoryType
  ) {
    setUser((current) => {
      if (!current) return null;

      return {
        ...current,
        inventory,
      };
    });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        setInventory,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}