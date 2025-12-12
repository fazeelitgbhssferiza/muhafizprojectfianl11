"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, LogIn, LogOut } from "lucide-react";
import EmergencyPopup from "./EmergencyPopup";

export default function Navbar() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsLoggedIn(!!localStorage.getItem("authToken"));

    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("authToken"));
    };

    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("auth-changed", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("auth-changed", handleAuthChange);
    };
  }, []);

  if (!mounted) return null;

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loginAs");

    window.dispatchEvent(new Event("auth-changed"));

    setIsLoggedIn(false);
  };

  return (
    <>
      <header className="w-full sticky top-0 z-50 bg-blue-500 shadow-md">
        <div className="text-white text-xs sm:text-sm py-2 px-4 flex flex-col sm:flex-row justify-between items-center gap-2">

          {/* Helpline */}
          <div className="text-center sm:text-left w-full sm:w-auto">
            📞 Helpline: 1121 | 📧 pm.swdfata@gmail.com
          </div>

          {/* Menu Items - ALWAYS visible now */}
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto mt-2 sm:mt-0">
            
            {/* Track Complaint */}
            <Link
              href="/Track-Complaint"
              className="hover:underline px-3 py-1 text-white text-center"
            >
              Track Your Complaint
            </Link>

            {/* Emergency Button */}
            <button
              onClick={() => {
                const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
                if (!token) {
                  router.push("/auth/login");
                  return;
                }
                setOpenPopup(true);
              }}
              className="flex items-center justify-center gap-1 font-bold bg-red-700 text-white px-3 py-1 rounded hover:bg-red-800 transition"
            >
              <AlertTriangle className="w-4 h-4" />
              EMERGENCY
            </button>

            {/* Login / Logout */}
            {!isLoggedIn ? (
              <Link
                href="/auth/login"
                className="flex items-center justify-center gap-1 font-bold bg-white text-blue-700 px-3 py-1 rounded hover:bg-gray-100 transition"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-1 font-bold bg-red-700 text-white px-3 py-1 rounded hover:bg-red-800 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            )}

          </div>
        </div>
      </header>

      <EmergencyPopup open={openPopup} onClose={() => setOpenPopup(false)} />
    </>
  );
}
