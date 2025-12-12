"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaUser, FaUserCog, FaEye, FaEyeSlash } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    secret: "",
  });

  const [role, setRole] = useState("user");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Password visibility toggles
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const SECRET_KEY = process.env.SECRET_KEY;

  const handleSignup = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setMessage("");

    if (form.password !== form.confirmPassword) {
      setMessage("❌ Passwords do not match!");
      setLoading(false);
      return;
    }

    if (role === "admin" && form.secret !== SECRET_KEY) {
      setMessage("❌ Wrong Secret Key!");
      setLoading(false);
      return;
    }

    try {
      let response;

      if (role === "admin") {
        response = await apiRequest("/admins/signupAdmin", {
          method: "POST",
          data: {
            username: form.username,
            email: form.email,
            password: form.password,
          },
        });
      } else {
        response = await apiRequest("/users/signup", {
          method: "POST",
          data: {
            username: form.username,
            email: form.email,
            password: form.password,
          },
        });
      }

      setMessage(response?.message || "Account created!");
      setTimeout(() => router.push("/auth/login"), 800);

    } catch (err) {
      setMessage("❌ " + (err?.response?.data?.message || "Signup failed!"));
    }

    setLoading(false);
  };
console.log("Sending signup data:", { username: form.username, email: form.email, password: form.password });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-6">
      <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow-lg space-y-5">

        {/* Icon */}
        <div className="flex justify-center text-4xl">
          {role === "admin" ? (
            <FaUserCog className="text-blue-700" />
          ) : (
            <FaUser className="text-green-600" />
          )}
        </div>

        <h2 className="text-2xl font-bold text-center">Create Account</h2>

        <form className="space-y-4" onSubmit={handleSignup}>

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            className="w-full border px-3 py-2 rounded-lg text-base focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded-lg text-base focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {/* Password field with Eye icon */}
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="w-full border px-3 py-2 rounded-lg text-base focus:ring-2 focus:ring-blue-400 outline-none"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <span
              className="absolute right-3 top-3 text-gray-600 text-xl cursor-pointer"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password with Eye icon */}
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              className="w-full border px-3 py-2 rounded-lg text-base focus:ring-2 focus:ring-blue-400 outline-none"
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
            />

            <span
              className="absolute right-3 top-3 text-gray-600 text-xl cursor-pointer"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Secret Key only for admin */}
          {role === "admin" && (
            <input
              type="text"
              placeholder="Admin Secret Key"
              className="w-full border px-3 py-2 rounded-lg text-base focus:ring-2 focus:ring-blue-400 outline-none"
              onChange={(e) => setForm({ ...form, secret: e.target.value })}
            />
          )}

          {/* Role Dropdown */}
          <select
            className="w-full border px-3 py-2 rounded-lg text-base focus:ring-2 focus:ring-blue-400 outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Sign Up as User</option>
            <option value="admin">Sign Up as Admin</option>
          </select>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-700 text-white py-2 rounded-lg text-base hover:bg-blue-800 transition ${
              loading && "opacity-50 cursor-not-allowed"
            }`}
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        {message && (
          <p className="text-center text-red-600 font-medium text-base">
            {message}
          </p>
        )}

        <p className="text-center text-base">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-blue-700 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
