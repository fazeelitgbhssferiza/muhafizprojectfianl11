"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaTrash, FaCheckCircle, FaArrowLeft, FaTimes } from "react-icons/fa";

export default function DeleteAdminPage() {
  const router = useRouter();
  const { id } = useParams(); // admin id

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  // ---------------- FETCH ADMIN DETAILS ----------------
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        setLoading(true);
        const res = await apiRequest(`/admins/getAdminById/${id}`, {
          method: "GET",
          includeAuth: true,
          timeout: 30000,
        });

        const adminData = res?.data || res?.admin || res;
        if (adminData) setAdmin(adminData);
        else setError("Admin not found.");
      } catch (err) {
        console.error(err);
        setError("Failed to fetch admin details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAdmin();
  }, [id]);

  // ---------------- DELETE ADMIN ----------------
  const handleDelete = async () => {
    try {
      await apiRequest(`/admins/deleteAdmin/${id}`, {
        method: "DELETE",
        includeAuth: true,
        timeout: 30000,
      });

      setSuccessMsg("Admin deleted successfully.");
      setShowConfirm(false);

      // Navigate after 1.5s
      setTimeout(() => {
        router.replace("/AdminDashboard/User-Management");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError("Failed to delete admin. Try again.");
      setShowConfirm(false);
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  if (error)
    return (
      <p className="text-center mt-10 text-red-600 font-semibold">{error}</p>
    );

  if (!admin) return null;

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
          <h1 className="text-xl font-bold">Delete Admin</h1>
        </div>

        {/* Success Message */}
        {successMsg && (
          <div className="flex items-center text-green-600 mb-4 font-semibold">
            <FaCheckCircle className="mr-2" /> {successMsg}
          </div>
        )}

        {/* Admin Details */}
        <div className="mb-6 text-sm text-gray-700 space-y-2">
          <p><strong>Username:</strong> {admin.username || "N/A"}</p>
          <p><strong>Email:</strong> {admin.email || "N/A"}</p>
          <p><strong>Status:</strong> {admin.status ? admin.status.charAt(0).toUpperCase() + admin.status.slice(1) : "N/A"}</p>
          <p><strong>Created At:</strong> {admin.createdAt ? new Date(admin.createdAt).toLocaleDateString("en-GB") : "N/A"}</p>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => setShowConfirm(true)}
          className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
        >
          <FaTrash /> Delete Admin
        </button>

        {/* Confirmation Modal */}
        {showConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6">
              <h2 className="text-lg font-bold mb-4">Confirm Deletion</h2>
              <p className="mb-6">Are you sure you want to delete this admin?</p>

              <div className="flex flex-col sm:flex-row justify-end gap-4">
                <button
                  onClick={handleDelete}
                  className="flex items-center justify-center gap-1 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 w-full sm:w-auto"
                >
                  <FaTrash /> Yes
                </button>

                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex items-center justify-center gap-1 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 w-full sm:w-auto"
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
