"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";
import { FaPlus, FaTrash, FaEdit, FaVideo } from "react-icons/fa";
import { toast } from "react-hot-toast";

export default function VideoManagementPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch videos from API
  const fetchVideos = async () => {
    try {
      setLoading(true);
      const res = await apiRequest("/videos", { method: "GET", includeAuth: true });
      setVideos(res?.videos || []);
    } catch (error) {
      console.error("Error fetching videos:", error);
      toast.error("Failed to fetch videos");
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const getStatusBg = (status) => (status === "published" ? "bg-green-600" : "bg-red-600");

  const totalVideos = videos.length;
  const publishedCount = videos.filter((v) => v.status === "published").length;
  const unpublishedCount = videos.filter((v) => v.status !== "published").length;

  return (
    <div className="p-4 md:p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-3">
        <h1 className="text-2xl font-semibold">Video Management</h1>

        <Link
          href="/AdminDashboard/Video-Lectures-Management/AddVideoForm"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-start md:self-auto"
        >
          <FaPlus /> Add Video
        </Link>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="flex items-center gap-3 p-4 bg-orange-500 text-white rounded-lg shadow-md">
          <FaVideo className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Total Videos</h2>
            <p className="text-2xl sm:text-3xl font-bold">{totalVideos}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-green-600 text-white rounded-lg shadow-md">
          <FaVideo className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Published</h2>
            <p className="text-2xl sm:text-3xl font-bold">{publishedCount}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-red-600 text-white rounded-lg shadow-md">
          <FaVideo className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Unpublished</h2>
            <p className="text-2xl sm:text-3xl font-bold">{unpublishedCount}</p>
          </div>
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="overflow-x-auto w-full border rounded-lg hidden md:block">
        <table className="w-full text-left text-sm min-w-[700px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Instructor</th>
              <th className="p-3">Category</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-4 text-center">
                  Loading videos...
                </td>
              </tr>
            ) : videos.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-4 text-center">
                  No videos found.
                </td>
              </tr>
            ) : (
              videos.map((video) => (
                <tr key={video._id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{video.title}</td>
                  <td className="p-3">{video.instructor}</td>
                  <td className="p-3">{video.category}</td>
                  <td className="p-3">{video.duration}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded text-white text-xs ${getStatusBg(video.status)}`}
                    >
                      {video.status}
                    </span>
                  </td>
                  <td className="p-3 text-center flex justify-center items-center gap-3">
                    <Link
                      href={`/AdminDashboard/Video-Lectures-Management/EditVideoPage/${video._id}`}
                      className="text-green-600 hover:text-green-800"
                      title="Edit"
                    >
                      <FaEdit size={18} />
                    </Link>

                    <Link
                      href={`/AdminDashboard/Video-Lectures-Management/DeleteVideoPage/${video._id}`}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <FaTrash size={18} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE HORIZONTAL ROW CARDS */}
      <div className="md:hidden mt-6 overflow-x-auto">
        <div className="flex gap-4 px-2">
          {loading ? (
            <p className="text-center">Loading videos...</p>
          ) : videos.length === 0 ? (
            <p className="text-center">No videos found.</p>
          ) : (
            videos.map((video) => (
              <div
                key={video._id}
                className="flex-shrink-0 w-72 border rounded-lg p-4 shadow-sm bg-white flex flex-col"
              >
                <h2 className="font-semibold text-lg truncate">{video.title}</h2>

                <p className="text-sm text-gray-600 mt-1">
                  <strong>Instructor:</strong> {video.instructor}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  <strong>Category:</strong> {video.category}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  <strong>Duration:</strong> {video.duration}
                </p>

                <p className="mt-2">
                  <span
                    className={`px-3 py-1 rounded text-white text-xs ${getStatusBg(video.status)}`}
                  >
                    {video.status}
                  </span>
                </p>

                <div className="flex gap-4 mt-3">
                  <Link
                    href={`/AdminDashboard/Video-Lectures-Management/EditVideoPage/${video._id}`}
                    className="flex items-center gap-1 text-green-600 hover:text-green-800 text-sm"
                  >
                    <FaEdit /> Edit
                  </Link>

                  <Link
                    href={`/AdminDashboard/Video-Lectures-Management/DeleteVideoPage/${video._id}`}
                    className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm"
                  >
                    <FaTrash /> Delete
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
