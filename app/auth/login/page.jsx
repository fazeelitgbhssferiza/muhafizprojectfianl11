"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { 
  FaUser, FaUserCog, FaEnvelope, FaLock, FaEye, FaEyeSlash, 
  FaCheckCircle, FaTimesCircle 
} from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // Strict Email Pattern
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    setMessage("");

    // ---- Strict Email Validation ----
    if (!emailPattern.test(form.email.trim())) {
      setMessage("❌ Please enter a valid email address.");
      return;
    }

    // ---- Strict Password Validation ----
    if (form.password.trim().length < 8) {
      setMessage("❌ Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const loginData = {
        email: form.email.trim(),
        password: form.password.trim(),
      };

      const endpoint = role === "admin" ? "/admins/loginAdmin" : "/users/login";
      const response = await apiRequest(endpoint, { method: "POST", data: loginData });

      const token = response?.data?.token;

      if (!token) {
        setMessage("❌ " + (response?.data?.message || "Invalid Email or Password!"));
        setLoading(false);
        return;
      }

      // Store Token
      localStorage.setItem("authToken", token);
      localStorage.setItem("loginAs", role);

      // Show Success Modal ⭐
      setShowSuccess(true);

      setTimeout(() => {
        if (role === "admin") router.push("/AdminDashboard");
        else router.push("/");
      }, 1500);

    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Invalid Email or Password!"));
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">

      {/* SUCCESS MODAL ⭐ */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl text-center animate-fadeIn scale-110">
            <FaCheckCircle className="text-green-600 text-5xl mx-auto mb-3" />
            <h2 className="text-xl font-bold text-green-700">Login Successful!</h2>
            <p className="text-gray-600 mt-2">Redirecting...</p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

      <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow-lg space-y-6">

        <div className="flex justify-center text-4xl">
          {role === "admin" ? (
            <FaUserCog className="text-blue-700" />
          ) : (
            <FaUser className="text-green-600" />
          )}
        </div>

        <h2 className="text-2xl font-bold text-center">Login</h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          
          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              className="w-full border px-10 py-3 rounded-lg focus:ring-2 focus:ring-blue-400"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full border px-10 py-3 rounded-lg focus:ring-2 focus:ring-blue-400"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Role Selection */}
          <select
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition 
              ${loading && "opacity-50 cursor-not-allowed"}`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Error Message */}
        {message && (
          <p className="text-center text-red-600 font-medium flex items-center justify-center gap-2">
            <FaTimesCircle />
            {message}
          </p>
        )}

        <p className="text-center">
          <Link href="/auth/resetPassword" className="text-blue-700 font-semibold hover:underline">
            Reset Password?
          </Link>
        </p>

        <p className="text-center">
          Don’t have an account?{" "}
          <Link href="/auth/signup" className="text-blue-700 font-semibold hover:underline">
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
}
