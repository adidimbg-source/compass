import { User, ChevronRight } from "lucide-react";

type UserCardProps = {
  name: string;
  onClick: () => void;
};

export default function UserCard({ name, onClick }: UserCardProps) {
  return (
    <button
      onClick={onClick}
      className="
        w-full
        bg-white
        rounded-3xl
        px-6
        py-6
        flex
        items-center
        justify-between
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
          <User size={26} />
        </div>

        <span className="text-2xl font-semibold">
          {name}
        </span>
      </div>

      <ChevronRight size={28} />
    </button>
  );
}