import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";
import UserCard from "../components/UserCard";

import { useAuth } from "../store/AuthContext";
import { getUsers } from "../services/userService";

import type { FirebaseUser } from "../types/User";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [users, setUsers] = useState<FirebaseUser[]>([]);

  useEffect(() => {
    async function loadUsers() {
      const data = await getUsers();

      setUsers(
        data.filter((user) => user.active)
      );
    }

    loadUsers();
  }, []);

  function handleUserClick(user: FirebaseUser) {
    login({
  id: user.id,

  name: user.name,

  role: user.role,

  inventories: user.inventories as (
    | "Бар"
    | "Кухня"
  )[],

  inventory: user.inventories[0] as
    | "Бар"
    | "Кухня",

  active: user.active,
});

    if (user.inventories.length > 1) {
      navigate("/inventory-select");
    } else {
      navigate("/inventory");
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        <div className="flex justify-center mb-10">
          <img
  src={logo}
  alt="Compass"
  className="w-72"
/>
        </div>

        <p className="text-center text-gray-500 text-lg mb-8">
          Изберете потребител
        </p>

        <div className="space-y-5">

          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              onClick={() =>
                handleUserClick(user)
              }
            />
          ))}

        </div>

      </div>
    </div>
  );
}