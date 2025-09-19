"use client";
import { createContext, useContext, useEffect } from "react";
import { useState } from "react";
import { Search, LogOut } from "lucide-react";

interface User{
    name:string;
    email:string;

}


export default function Topbar() {
  const [search, setSearch] = useState("");

  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      {/* Searchbar */}
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-80">
        <Search className="text-gray-500 mr-2" size={18} />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {/* Right side: User + Exit */}
      <div className="flex items-center gap-6">
        <span className="font-medium text-gray-700">Hello, User 👤</span>
        <button className="flex items-center gap-2 text-red-600 hover:text-red-700">
          <LogOut size={18} />
          Exit
        </button>
      </div>
    </div>
  );
}
