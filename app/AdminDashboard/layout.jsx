"use client";

import { useState, useEffect } from "react";
import AdminSidebar from "./components/AdminSidebar";
import { FaBars } from "react-icons/fa";

export default function AdminLayout({ children }) {
  const [activeMenu, setActiveMenu] = useState("Emergency Alerts");
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-gray-100 relative">

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar Drawer */}
      <div
        className={`
          fixed z-50 top-0 left-0 h-full w-64 flex flex-col bg-white shadow-md
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:shadow-none
        `}
      >
        {/* Mobile Header inside sidebar */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200">
          <h1 className="text-lg font-bold text-blue-700">Admin Dashboard</h1>
          <button
            className="text-gray-700 text-xl p-2"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Sidebar Menu */}
        <AdminSidebar
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          closeSidebar={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full">
        {/* Mobile Top Bar */}
        <header className="md:hidden flex items-center justify-between bg-white shadow-md p-4 sticky top-0 z-30">
          <button
            className="text-gray-700 text-2xl p-2 rounded hover:bg-gray-200 transition"
            onClick={() => setSidebarOpen(true)}
          >
            <FaBars />
          </button>
          <h1 className="text-lg font-bold text-blue-700 truncate">{activeMenu}</h1>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
