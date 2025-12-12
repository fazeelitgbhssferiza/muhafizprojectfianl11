"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaTrash, FaCheckCircle, FaArrowLeft, FaTimes } from "react-icons/fa";

export default function DeleteUserPage() {
  const router = useRouter();
  const { id } = useParams(); // user id

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  // ---------------- FETCH USER DETAILS ----------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await apiRequest(`/users/getUserById/${id}`, {
          method: "GET",
          includeAuth: true,
          timeout: 30000,
        });

        const userData = res?.data || res?.user || res;
        if (userData) setUser(userData);
        else setError("User not found.");
      } catch (err) {
        console.error(err);
        setError("Failed to fetch user details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUser();
  }, [id]);

  // ---------------- DELETE USER ----------------
  const handleDelete = async () => {
    try {
      await apiRequest(`/users/deleteUser/${id}`, {
        method: "DELETE",
        includeAuth: true,
        timeout: 30000,
      });

      setSuccessMsg("User deleted successfully.");
      setShowConfirm(false);

      // Navigate to User Management after 1.5s
      setTimeout(() => {
        router.replace("/AdminDashboard/User-Management");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError("Failed to delete user. Try again.");
      setShowConfirm(false);
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  if (error)
    return (
      <p className="text-center mt-10 text-red-600 font-semibold">{error}</p>
    );

  if (!user) return null;

  return (
    <div className="flex justify-center p-4 bg-gray-50 min-h-screen">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6 relative">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => router.replace("/AdminDashboard/User-Management")}
            className="text-gray-600 hover:text-gray-900 mr-2"
          >
            <FaArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">Delete User</h1>
        </div>

        {/* Success Message */}
        {successMsg && (
          <div className="flex items-center text-green-600 mb-4 font-semibold">
            <FaCheckCircle className="mr-2" /> {successMsg}
          </div>
        )}

        {/* User Details */}
        <div className="mb-4 text-sm text-gray-700 space-y-2">
          <p>
            <strong>Username:</strong> {user.username || "N/A"}
          </p>
          <p>
            <strong>Email:</strong> {user.email || "N/A"}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            {user.status ? user.status.charAt(0).toUpperCase() + user.status.slice(1) : "N/A"}
          </p>
          <p>
            <strong>Created At:</strong>{" "}
            {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-GB") : "N/A"}
          </p>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => setShowConfirm(true)}
          className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
        >
          <FaTrash /> Delete User
        </button>

        {/* Confirmation Modal */}
        {showConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6">
              <h2 className="text-lg font-bold mb-4">Confirm Deletion</h2>
              <p className="mb-6">Are you sure you want to delete this user?</p>

              <div className="flex justify-end gap-4">
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                >
                  <FaTrash /> Yes
                </button>

                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                >
                  <FaTimes /> No
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
