import { Home, Users, Package, BarChart, Settings } from "lucide-react";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/" },
    { name: "Users", icon: <Users size={20} />, path: "/users" },
    { name: "Products", icon: <Package size={20} />, path: "/products" },
    { name: "Analytics", icon: <BarChart size={20} />, path: "/analytics" },
    { name: "Settings", icon: <Settings size={20} />, path: "/settings" },
  ];

  return (
    <aside className="bg-gray-900 text-gray-200 w-64 min-h-screen p-4 hidden md:block">
      <h1 className="text-2xl font-bold mb-6">AdminPanel</h1>
      <nav className="space-y-4">
        {links.map((link, i) => (
          <a
            key={i}
            href={link.path}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700 transition"
          >
            {link.icon} {link.name}
          </a>
        ))}
      </nav>
    </aside>
  );
}
