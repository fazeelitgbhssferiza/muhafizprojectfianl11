"use client";

import Link from "next/link";
import { usePathname } from "next/navigation"; // ✅ must import this
import {
  FaBell,
  FaUsers,
  FaFileAlt,
  FaNewspaper,
  FaBook,
  FaVideo,
  FaEnvelope,
  FaUserShield,
  FaCalendarAlt
} from "react-icons/fa";

export default function AdminSidebar({ activeMenu, setActiveMenu, closeSidebar }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Emergency Alerts", icon: FaBell, href: "/AdminDashboard/Emergency-Alerts" },
    { name: "Users", icon: FaUsers, href: "/AdminDashboard/User-Management" },
    { name: "Complaints", icon: FaFileAlt, href: "/AdminDashboard/Complaints-Management" },
    { name: "News", icon: FaNewspaper, href: "/AdminDashboard/News-Management" },
    { name: "E-Books", icon: FaBook, href: "/AdminDashboard/Ebooks-Management" },
    { name: "Service Booking", icon: FaCalendarAlt, href: "/AdminDashboard/ServiceBooiking-Management" },
    { name: "Videos", icon: FaVideo, href: "/AdminDashboard/Video-Lectures-Management" },
    { name: "Message", icon: FaEnvelope, href: "/AdminDashboard/Message-Management" },
    { name: "Staff", icon: FaUserShield, href: "/AdminDashboard/Staff-Management" },
  ];

  return (
    <aside className="flex flex-col h-full bg-white">
      {/* Sidebar Header */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-200">
        <FaUserShield className="text-blue-700 w-6 h-6" />
        <h1 className="font-bold text-xl text-black">Admin Dashboard</h1>
      </div>

      {/* Menu Items */}
      <ul className="flex-1 flex flex-col overflow-y-auto px-2 py-4 gap-1">
        {menuItems.map((item, idx) => {
          const isActive = pathname === item.href;

          return (
            <li key={idx}>
              <Link
                href={item.href}
                onClick={() => {
                  setActiveMenu(item.name);
                  if (closeSidebar) closeSidebar(); // close drawer on mobile
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition
                  ${isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-blue-500 hover:text-white"
                  }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
