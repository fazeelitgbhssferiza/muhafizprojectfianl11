"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaBook, FaUser, FaTags, FaClock, FaCheck, FaTimes, FaUpload, FaArrowLeft } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function AddVideoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    instructor: "",
    category: "Child Rights",
    duration: "",
    status: "active",
    videoFile: null,
  });
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [successModal, setSuccessModal] = useState(false);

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

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "videoFile") {
      setForm((prev) => ({ ...prev, videoFile: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.instructor || !form.category || !form.duration || !form.videoFile) {
      alert("Please fill all required fields and upload a video file");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("instructor", form.instructor);
      formData.append("category", form.category);
      formData.append("duration", form.duration);
      formData.append("status", form.status);
      formData.append("videoFile", form.videoFile);

      // ✅ Using apiRequest properly with FormData and progress
      await apiRequest("/videos/uploadVideo", {
        method: "POST",
        data: formData,
        includeAuth: true,
        formData: true,
        onUploadProgress: (event) => {
          const percentCompleted = Math.round((event.loaded * 100) / event.total);
          setProgress(percentCompleted);
        },
      });

      // Reset form & show success modal
      setForm({
        title: "",
        instructor: "",
        category: "Child Rights",
        duration: "",
        status: "active",
        videoFile: null,
      });
      setProgress(0);
      setSuccessModal(true);

    } catch (error) {
      console.error("Error adding video:", error);
      alert(error.message || "Failed to add video");
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/Video-Lectures-Management");
  };

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      <button
        onClick={() => router.push("/AdminDashboard/Video-Lectures-Management")}
        className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-6">Add Video</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        {/* Title */}
        <div className="flex flex-col">
          <label className="flex items-center gap-2 mb-1"><FaBook /> Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter video title"
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Instructor */}
        <div className="flex flex-col">
          <label className="flex items-center gap-2 mb-1"><FaUser /> Instructor</label>
          <input
            type="text"
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            placeholder="Instructor name"
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <label className="flex items-center gap-2 mb-1"><FaTags /> Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div className="flex flex-col">
          <label className="flex items-center gap-2 mb-1"><FaClock /> Duration</label>
          <input
            type="text"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="Video duration e.g., 10:30"
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label className="flex items-center gap-2 mb-1"><FaCheck /> Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="pending">Pending</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        {/* Video File */}
        <div className="flex flex-col">
          <label className="flex items-center gap-2 mb-1"><FaUpload /> Upload Video</label>
          <input
            type="file"
            name="videoFile"
            accept="video/*"
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Upload Progress */}
        {loading && (
          <div className="w-full bg-gray-200 rounded h-2 mt-2">
            <div className="bg-blue-600 h-2 rounded" style={{ width: `${progress}%` }} />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex justify-center items-center gap-2"
        >
          {loading ? `Uploading... ${progress}%` : "Add Video"}
        </button>
      </form>

      {/* SUCCESS MODAL */}
      {successModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={closeModal}
            >
              <FaTimes />
            </button>
            <h2 className="text-xl font-semibold mb-2 text-green-600">
              Video Added Successfully!
            </h2>
            <p className="mb-4">The video has been added to your Video library.</p>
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
