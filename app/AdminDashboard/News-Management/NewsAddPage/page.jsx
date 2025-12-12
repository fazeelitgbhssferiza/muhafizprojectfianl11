"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSave, FaArrowLeft, FaUpload, FaCheck } from "react-icons/fa";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";

export default function NewsAddPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    date: "",
    published: "No",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false); // modal state
  const [addedTitle, setAddedTitle] = useState(""); // store added news title

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleImageChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("date", formData.date);
      data.append("published", formData.published);
      if (image) data.append("image", image);

      const res = await apiRequest("/news/createNews", {
        method: "POST",
        data,
        formData: true,
        includeAuth: true,
      });

      if (res?.success) {
        setAddedTitle(formData.title); // set title for modal
        setSuccessModal(true); // show modal
      } else {
        alert(res?.message || "Error adding news!");
      }
    } catch (err) {
      console.error("Failed to add news:", err);
      alert("Error adding news!");
    } finally {
      setLoading(false);
    }
  };

  const handleModalOk = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/News-Management");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="bg-white shadow-md p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Link href="/AdminDashboard/News-Management">
          <button className="text-blue-600 flex items-center gap-1 hover:underline">
            <FaArrowLeft /> Back
          </button>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-blue-700">Add News</h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white shadow-md mt-5 p-4 sm:p-6 rounded-lg space-y-4">
        <div>
          <label className="block font-semibold text-gray-700">Title</label>
          <input type="text" name="title" required value={formData.title} onChange={handleChange} placeholder="Enter news title" className="w-full border p-2 rounded-md mt-1" />
        </div>

        <div>
          <label className="block font-semibold text-gray-700">Category</label>
          <select name="category" required value={formData.category} onChange={handleChange} className="w-full border p-2 rounded-md mt-1">
            <option value="">Select Category</option>
            <option value="announcements">Announcements</option>
            <option value="events">Events</option>
            <option value="campaigns">Campaigns</option>
            <option value="policies">Policies</option>
            <option value="success">Success</option>
            <option value="workshops">Workshops</option>
            <option value="all">All</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold text-gray-700">Description</label>
          <textarea name="description" rows="4" required value={formData.description} onChange={handleChange} placeholder="Enter news description" className="w-full border p-2 rounded-md mt-1" />
        </div>

        <div>
          <label className="block font-semibold text-gray-700">Date</label>
          <input type="date" name="date" required value={formData.date} onChange={handleChange} className="w-full border p-2 rounded-md mt-1" />
        </div>

        <div>
          <label className="block font-semibold text-gray-700">Published</label>
          <select name="published" required value={formData.published} onChange={handleChange} className="w-full border p-2 rounded-md mt-1">
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold text-gray-700">Upload Image</label>
          <label className="mt-2 flex items-center gap-2 bg-gray-200 p-2 rounded-lg cursor-pointer hover:bg-gray-300 w-max">
            <FaUpload /> Select Image
            <input type="file" onChange={handleImageChange} className="hidden" />
          </label>
          {image && <p className="text-sm text-green-600 mt-1">{image.name} selected</p>}
        </div>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-blue-700">
          <FaSave /> {loading ? "Saving..." : "Save News"}
        </button>
      </form>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center space-y-4">
            <div className="text-green-600 text-4xl flex justify-center">
              <FaCheck />
            </div>
            <p className="text-gray-700 font-semibold">News Added Successfully!</p>
            <p className="text-gray-600">Title: <span className="font-bold">{addedTitle}</span></p>
            <button
              onClick={handleModalOk}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <FaCheck /> OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
