"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function ResetPassword() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    role: "user",
  });

  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePassword = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("❌ New password and confirm password do not match");
      return;
    }

    try {
      const endpoint =
        formData.role === "admin"
          ? "/admins/resetPasswordAdmin"
          : "/users/resetPassword";

      const response = await apiRequest(endpoint, {
        method: "PUT",
        data: formData,
        includeAuth: false,
      });

      setMessage(response?.message || "Password reset successfully!");

      setTimeout(() => {
        router.push("/auth/login");
      }, 1000);

    } catch (err) {
      const errorText =
        err?.response?.data?.message ||
        err?.message ||
        "An unexpected error occurred";
      setMessage("❌ " + errorText);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-6">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Reset Password
        </h2>

        {/* Message */}
        {message && (
          <p className="text-center text-red-600 text-sm sm:text-base">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

          {/* Email */}
          <div className="relative">
            <AiOutlineMail className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-3 border rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Role */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-3 py-3 border rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {/* Old Password */}
          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type={showPassword.oldPassword ? "text" : "password"}
              name="oldPassword"
              placeholder="Old Password"
              value={formData.oldPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-3 border rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <span
              onClick={() => togglePassword("oldPassword")}
              className="absolute right-3 top-3 text-gray-600 text-xl cursor-pointer"
            >
              {showPassword.oldPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* New Password */}
          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type={showPassword.newPassword ? "text" : "password"}
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-3 border rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <span
              onClick={() => togglePassword("newPassword")}
              className="absolute right-3 top-3 text-gray-600 text-xl cursor-pointer"
            >
              {showPassword.newPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type={showPassword.confirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-3 border rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <span
              onClick={() => togglePassword("confirmPassword")}
              className="absolute right-3 top-3 text-gray-600 text-xl cursor-pointer"
            >
              {showPassword.confirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-base font-medium hover:bg-blue-700 transition"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
