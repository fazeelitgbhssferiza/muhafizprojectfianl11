"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";
import { FaArrowLeft } from "react-icons/fa";

export default function EditAdminPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    status: "active",
  });

  const statuses = ["active", "inactive", "suspended"];

  // Fetch admin data
  useEffect(() => {
    if (id) fetchAdmin();
  }, [id]);

  const fetchAdmin = async () => {
    try {
      setLoading(true);

      const res = await apiRequest(`/admins/getAdminById/${id}`, {
        method: "GET",
        includeAuth: true,
      });

      const admin = res?.admin || res?.data || res;

      setForm({
        username: admin.username,
        email: admin.email,
        status: admin.status,
      });

    } catch (err) {
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  // Update admin
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);

      await apiRequest(`/admins/updateAdmin/${id}`, {
        method: "PUT",
        includeAuth: true,
        data: form,
        successMessage: "Admin updated successfully!",
      });

      // Show success modal instead of direct redirect
      setSuccessModal(true);

    } catch (err) {
      toast.error("Update failed");
    } finally {
      setUpdating(false);
    }
  };

  // Close modal and redirect
  const closeModal = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/User-Management");
  };

  if (loading) return <p className="text-center p-4">Loading...</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-6">Edit Admin</h1>

      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 rounded-md shadow-md space-y-5"
      >
        {/* Username */}
        <div>
          <label className="font-semibold">Username</label>
          <input
            type="text"
            value={form.username}
            name="username"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full mt-1 px-3 py-2 border rounded"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold">Email</label>
          <input
            type="email"
            value={form.email}
            name="email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full mt-1 px-3 py-2 border rounded"
            required
          />
        </div>

        {/* Status */}
        <div>
          <label className="font-semibold">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full mt-1 px-3 py-2 border rounded bg-white"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Update Button */}
        <button
          type="submit"
          disabled={updating}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {updating ? "Updating..." : "Update Admin"}
        </button>
      </form>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md text-center w-80">
            <h2 className="text-xl font-semibold text-green-600 mb-2">
              Admin Updated!
            </h2>
            <p className="mb-4">The admin has been successfully updated.</p>
            <button
              onClick={closeModal}
              className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
