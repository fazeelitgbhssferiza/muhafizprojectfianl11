"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-hot-toast";

export default function EditVideoPage() {
  const router = useRouter();
  const params = useParams();
  const videoId = params?.id;

  const categories = [
    "Child Rights",
    "Child Protection",
    "Education",
    "Women Empowerment",
    "Parenting",
    "Legal",
    "Health",
    "Training",
  ];

  const [video, setVideo] = useState(null);
  const [form, setForm] = useState({
    title: "",
    instructor: "",
    category: "Child Rights",
    duration: "",
    status: "pending",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  // Fetch video details from backend
  const fetchVideo = async () => {
    if (!videoId) return;
    try {
      setLoading(true);
      const res = await apiRequest(`/videos/${videoId}`, {
        method: "GET",
        includeAuth: true,
      });
      if (!res?.video) {
        setVideo(null);
        toast.error("Video not found");
        return;
      }
      setVideo(res.video);
      setForm({
        title: res.video.title || "",
        instructor: res.video.instructor || "",
        category: res.video.category || "Child Rights",
        duration: res.video.duration || "",
        status: res.video.status || "pending",
      });
    } catch (error) {
      console.error("Error fetching video:", error);
      toast.error("Failed to fetch video details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, [videoId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      await apiRequest(`/videos/updateVideo/${videoId}`, {
        method: "PUT",
        data: form,
        includeAuth: true,
        successMessage: "Video updated successfully!",
      });
      setSuccessModal(true);
    } catch (error) {
      console.error("Error updating video:", error);
      toast.error(error.message || "Failed to update video");
    } finally {
      setUpdating(false);
    }
  };

  const closeModal = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/Video-Lectures-Management");
  };

  if (loading) return <p className="p-4 text-center">Loading video details...</p>;
  if (!video) return <p className="p-4 text-center">Video not found.</p>;

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => router.push("/AdminDashboard/Video-Lectures-Management")}
        className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-6">Edit Video</h1>

      <form onSubmit={handleUpdate} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        {/* Title */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Instructor */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Instructor</label>
          <input
            type="text"
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Duration</label>
          <input
            type="text"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* Video (Read-only) */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Video File</label>
          <input
            type="text"
            value={video.videoUrl || "No video URL"}
            readOnly
            className="border px-3 py-2 rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={updating}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex justify-center"
        >
          {updating ? "Updating..." : "Update Video"}
        </button>
      </form>

      {/* SUCCESS MODAL */}
      {successModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full relative">
            <h2 className="text-xl font-semibold mb-2 text-green-600">
              Video Updated Successfully!
            </h2>
            <p className="mb-4">All editable fields have been updated.</p>
            <button
              onClick={closeModal}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
