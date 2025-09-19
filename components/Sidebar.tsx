"use client";

import { useState } from "react";
import { Home, User, Settings, LogOut, LayoutDashboard } from "lucide-react";

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Profile", icon: <User size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100 shadow-lg flex flex-col">
      {/* Logo */}
      <div className="px-6 py-4 border-b border-gray-700">
        <h1 className="text-xl font-bold tracking-wide text-white">MyApp</h1>
        <p className="text-sm text-gray-400">Welcome 👋</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`flex items-center w-full px-4 py-2 rounded-lg text-left transition ${
              active === item.name
                ? "bg-gray-700 text-white"
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-4 py-4 border-t border-gray-700">
        <button className="flex items-center w-full px-4 py-2 rounded-lg text-gray-400 hover:bg-red-600 hover:text-white transition">
          <LogOut size={20} className="mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
}
