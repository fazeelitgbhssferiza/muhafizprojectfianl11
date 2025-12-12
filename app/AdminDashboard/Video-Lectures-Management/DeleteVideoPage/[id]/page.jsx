"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaArrowLeft, FaTrash, FaExclamationTriangle, FaTimes } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";

export default function DeleteVideoPage() {
  const { id } = useParams();
  const router = useRouter();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch all videos and find the one with matching ID
  const fetchVideo = async () => {
    try {
      const res = await apiRequest("/videos", {
        method: "GET",
        includeAuth: true,
      });

      const videosList = res?.videos || res?.data?.videos || [];
      const videoData = videosList.find(v => v._id === id) || null;
      setVideo(videoData);

      if (!videoData) toast.error("Video not found");
    } catch (error) {
      console.error("Error fetching video:", error);
      toast.error("Failed to fetch video details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, []);

  // Delete video
  const handleDelete = async () => {
    try {
      setDeleting(true);
      await apiRequest(`/videos/deleteVideo/${id}`, {
        method: "DELETE",
        includeAuth: true,
      });

      toast.success("Video deleted successfully!");
      setShowModal(false);
      router.push("/AdminDashboard/Video-Lectures-Management");
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Failed to delete video");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 bg-gray-50 flex flex-col items-center">
      <div className="w-full max-w-xl">
        {/* Back Button */}
        <button
          onClick={() => router.push("/AdminDashboard/Video-Lectures-Management")}
          className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
        >
          <FaArrowLeft /> Back
        </button>

        <h1 className="text-2xl font-semibold mb-4">Delete Video</h1>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : !video ? (
          <p className="text-red-600 font-medium">Video not found.</p>
        ) : (
          <div className="border rounded-lg p-4 bg-white shadow space-y-3">
            <h2 className="text-xl font-semibold">{video.title}</h2>
            <p className="text-gray-700">
              <strong>Instructor:</strong> {video.instructor}
            </p>
            <p className="text-gray-700">
              <strong>Category:</strong> {video.category}
            </p>
            <p className="text-gray-700">
              <strong>Duration:</strong> {video.duration}
            </p>

            <p className="mt-4 text-red-600 font-medium">
              ⚠ This action cannot be undone.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center justify-center gap-2 w-full sm:w-auto bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                <FaTrash /> Delete Video
              </button>

              <button
                onClick={() => router.push("/AdminDashboard/Video-Lectures-Management")}
                className="w-full sm:w-auto bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showModal && video && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm animate-fadeIn">
            <div className="flex items-center gap-3 mb-4">
              <FaExclamationTriangle className="text-red-500 text-2xl" />
              <h2 className="text-lg font-bold">Confirm Delete</h2>
            </div>

            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <b>{video.title}</b>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className={`px-4 py-2 bg-red-600 text-white rounded-lg flex items-center gap-2 hover:bg-red-700 transition ${
                  deleting ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                <FaTrash /> {deleting ? "Deleting..." : "Yes"}
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 flex items-center gap-2"
              >
                <FaTimes /> No
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from {opacity: 0; transform: scale(0.95);}
          to {opacity: 1; transform: scale(1);}
        }
      `}</style>
    </div>
  );
}
