"use client";

import { useAuth } from "@/context/AuthContext";
import { Search, Bell, User } from "lucide-react";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="h-16 w-full border-b border-gray-50 bg-white sticky top-0 z-30 px-6 backdrop-blur-md bg-white/80">
      <div className="flex h-full items-center justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="relative w-full max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Qidiruv..."
              className="w-full rounded-xl border border-gray-100 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none transition-all duration-200"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative rounded-xl p-2 text-gray-400 hover:bg-gray-50 hover:text-indigo-600 transition-all duration-200">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
          </button>
          
          <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <div className="h-10 w-10 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 flex items-center justify-center border border-indigo-100">
              <User className="h-5 w-5 text-indigo-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
