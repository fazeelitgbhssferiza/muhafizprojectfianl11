"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  FaHome,
  FaBook,
  FaUsers,
  FaGraduationCap,
  FaExclamationTriangle,
  FaCalendarCheck,
  FaMapMarkerAlt,
  FaHeartbeat,
  FaNewspaper,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const router = useRouter();

  useEffect(() => setMounted(true), []);

  // 🔥 AUTH-PROTECTED BUTTON ACTION
  const handleProtectedClick = (href) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    if (!token) {
      router.push("/auth/login");
      return;
    }

    setOpenPopup(true);
    setMobileMenuOpen(false);
    router.push(href);
  };

  const menuItems = [
    { label: "Home", href: "/", icon: <FaHome />, protected: false },

    { label: "Learn & Stay Aware", href: "/LearningHub", icon: <FaGraduationCap />, protected: true },

    { label: "Connect & Support", href: "/ConnectSupport", icon: <FaUsers />, protected: false },

    { label: "Build Your Skills", href: "/eLearning", icon: <FaBook />, protected: true },

    { label: "Report a Concern", href: "/ReportIncident", icon: <FaExclamationTriangle />, protected: true },

    { label: "Book Our Services", href: "/BookOurServices", icon: <FaCalendarCheck />, protected: true },

    { label: "Find Services Near You", href: "/FindServices", icon: <FaMapMarkerAlt />, protected: false },

    { label: "Mentalal Welbeing Support", href: "/MentalSupport", icon: <FaHeartbeat />, protected: false },

    { label: "News Updates", href: "/NewsUpdates", icon: <FaNewspaper />, protected: true },

    { label: "Helpline", href: "/Helpline", icon: <FaPhoneAlt />, protected: true },
  ];

  if (!mounted) return null;

  const row1 = menuItems.slice(0, 5);
  const row2 = menuItems.slice(5, 10);

  return (
    <nav className="sticky top-0 z-[1000] bg-blue-900 text-white shadow-md w-full">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={60}
            height={60}
            className="object-contain"
          />
          <h1 className="text-lg sm:text-xl font-bold leading-tight">
            I Am for Every Child / Muhafiz
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-col">

          {/* Row 1 */}
          <div className="grid grid-cols-5 gap-2">
            {row1.map((item) => (
              <button
                key={item.label}
                onClick={() =>
                  item.protected
                    ? handleProtectedClick(item.href)
                    : router.push(item.href)
                }
                className="flex items-center justify-center h-9 px-4 text-white rounded hover:bg-blue-700 transition no-underline text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-5 gap-2 mt-1">
            {row2.map((item) => (
              <button
                key={item.label}
                onClick={() =>
                  item.protected
                    ? handleProtectedClick(item.href)
                    : router.push(item.href)
                }
                className="flex items-center justify-center h-9 px-4 text-white rounded hover:bg-blue-700 transition no-underline text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <ul className="md:hidden bg-white px-4 pb-3 space-y-1 text-sm font-medium">
          {menuItems.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span className="text-blue-700 text-base">{item.icon}</span>

              <button
                onClick={() =>
                  item.protected
                    ? handleProtectedClick(item.href)
                    : router.push(item.href)
                }
                className="block py-2 px-3 rounded text-blue-700 hover:bg-blue-100 transition-colors duration-200 w-full text-left"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
