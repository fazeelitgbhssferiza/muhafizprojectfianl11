"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";
import { FaArrowLeft } from "react-icons/fa";

export default function EditNewsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    published: "No",
  });

  const categories = [
    "announcements",
    "events",
    "campaigns",
    "policies",
    "success",
    "workshops",
  ];

  // Fetch Existing News
  useEffect(() => {
    if (id) fetchNews();
  }, [id]);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const res = await apiRequest(`/news/${id}`, {
        method: "GET",
        includeAuth: true,
      });

      if (!res?.data) {
        toast.error("News not found.");
        return;
      }

      setForm({
        title: res.data.title || "",
        category: res.data.category || "",
        description: res.data.description || "",
        published: res.data.published === "Yes" ? "Yes" : "No",
      });
    } catch (error) {
      toast.error("Failed to load news.");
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

  // Update News
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      await apiRequest(`/news/updateNews/${id}`, {
        method: "PUT",
        data: form,
        includeAuth: true,
        successMessage: "News updated successfully!",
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
    router.push("/AdminDashboard/News-Management");
  };

  if (loading)
    return <p className="text-center p-4">Loading news...</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-6">Edit News</h1>

      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 rounded-md shadow-md space-y-5"
      >
        {/* Title */}
        <div>
          <label className="font-semibold">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded focus:ring focus:ring-blue-300"
            placeholder="Enter news title"
            required
          />
        </div>

        {/* Category Select */}
        <div className="relative z-20">
          <label className="font-semibold">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded bg-white focus:ring focus:ring-blue-300 cursor-pointer appearance-none"
            required
          >
            <option value="" disabled>Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-[55%] -translate-y-1/2 text-gray-600">
            ▼
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="5"
            className="w-full mt-1 px-3 py-2 border rounded focus:ring focus:ring-blue-300"
            placeholder="Write description..."
            required
          ></textarea>
        </div>

        {/* Published Status */}
        <div>
          <label className="font-semibold">Published</label>
          <select
            name="published"
            value={form.published}
            onChange={handleChange}
            className={`ml-2 mt-1 px-7 py-2 border rounded
              ${
                form.published === "Yes"
                  ? "bg-green-600 text-white"
                  : "bg-red-600 text-white"
              }`}
          >
            <option value="Yes" className="text-black bg-white">Yes</option>
            <option value="No" className="text-black bg-white">No</option>
          </select>
        </div>

        {/* Update Button */}
        <button
          type="submit"
          disabled={updating}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {updating ? "Updating..." : "Update News"}
        </button>
      </form>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md text-center w-80">
            <h2 className="text-xl font-semibold text-green-600 mb-2">
              News Updated!
            </h2>
            <p className="mb-4">Your changes have been successfully saved.</p>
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
