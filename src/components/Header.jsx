import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md">
      {/* Search */}
      <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg w-1/3">
        <Search className="text-gray-500" size={18} />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none flex-1"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={22} className="text-gray-600" />
          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="avatar"
          className="w-10 h-10 rounded-full border"
        />
      </div>
    </header>
  );
}
