import {
  X,
  Home,
  History,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../store/AuthContext";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({
  open,
  onClose,
}: SidebarProps) {
  const navigate = useNavigate();

  const { logout } = useAuth();

  if (!open) return null;

  function navigateTo(path: string) {
    navigate(path);
    onClose();
  }

  function handleLogout() {
    logout();

    navigate("/");

    onClose();
  }

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      <aside
        className="
          fixed
          left-0
          top-0
          h-screen
          w-72
          bg-white
          shadow-2xl
          z-50
          flex
          flex-col
        "
      >
        <div className="flex items-center justify-between p-6 border-b">

          <h2 className="text-2xl font-bold text-[#7B3F00]">
            COMPASS
          </h2>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 rounded-full p-2 transition"
          >
            <X size={22} />
          </button>

        </div>

        <nav className="flex-1 p-4 space-y-2">

          <button
            onClick={() => navigateTo("/inventory")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-2xl
              hover:bg-gray-100
              transition
            "
          >
            <Home size={20} />

            Начало
          </button>

          <button
            onClick={() => navigateTo("/history")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-2xl
              hover:bg-gray-100
              transition
            "
          >
            <History size={20} />

            История
          </button>

        </nav>

        <div className="border-t p-4">

          <button
            onClick={handleLogout}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-2xl
              text-red-600
              hover:bg-red-50
              transition
            "
          >
            <LogOut size={20} />

            Изход
          </button>

        </div>

      </aside>
    </>
  );
}