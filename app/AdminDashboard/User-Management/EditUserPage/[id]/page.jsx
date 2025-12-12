"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";
import { FaArrowLeft } from "react-icons/fa";

export default function EditUserPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    status: "registered",
    password: "",
  });

  const statuses = ["registered", "active", "inactive"];

  // Fetch Existing User
  useEffect(() => {
    if (id) fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await apiRequest(`/users/getUserById/${id}`, {
        method: "GET",
        includeAuth: true,
      });

      if (!res?.data && !res?.user) {
        toast.error("User not found.");
        return;
      }

      const user = res.data || res.user || res;

      setForm({
        username: user.username || "",
        email: user.email || "",
        status: user.status || "registered",
        password: "",
      });
    } catch (error) {
      toast.error("Failed to load user data.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Input Change
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Update User
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);

      // Remove empty fields (optional password)
      const payload = {};
      Object.keys(form).forEach((key) => {
        const value = form[key];
        if (value !== "" && value != null) payload[key] = value;
      });

      await apiRequest(`/users/updateUser/${id}`, {
        method: "PUT",
        data: payload,
        includeAuth: true,
        successMessage: "User updated successfully!",
      });

      setSuccessModal(true);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  // Success modal → redirect
  const closeModal = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/User-Management");
  };

  if (loading) return <p className="text-center p-4">Loading user data...</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-6">Edit User</h1>

      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 rounded-md shadow-md space-y-5"
      >
        {/* Username */}
        <div>
          <label className="font-semibold">Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded focus:ring focus:ring-blue-300"
            placeholder="Enter username"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded focus:ring focus:ring-blue-300"
            placeholder="Enter email"
            required
          />
        </div>

        {/* Status */}
        <div>
          <label className="font-semibold">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded bg-white focus:ring focus:ring-blue-300 cursor-pointer appearance-none"
            required
          >
            <option value="" disabled>Select status</option>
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
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {updating ? "Updating..." : "Update User"}
        </button>
      </form>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md text-center w-80">
            <h2 className="text-xl font-semibold text-green-600 mb-2">
              User Updated!
            </h2>
            <p className="mb-4">The user has been successfully updated.</p>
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
