"use client";

import { useState, useEffect } from "react";
import {
  Video,
  UserCheck,
  ShieldCheck,
  GraduationCap,
  Heart,
  Book,
  FileText,
  Globe,
} from "lucide-react";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://mohafizbackend-1.onrender.com/api";

const categories = [
  { name: "All Videos", icon: Video, color: "text-sky-700" },
  { name: "Child Rights", icon: UserCheck, color: "text-purple-500" },
  { name: "Child Protection", icon: ShieldCheck, color: "text-red-500" },
  { name: "Education", icon: GraduationCap, color: "text-green-500" },
  { name: "Women Empowerment", icon: Heart, color: "text-pink-500" },
  { name: "Parenting", icon: Book, color: "text-yellow-500" },
  { name: "Legal", icon: FileText, color: "text-indigo-500" },
  { name: "Health", icon: Globe, color: "text-teal-500" },
  { name: "Training", icon: GraduationCap, color: "text-orange-500" },
];

export default function VideoLectures() {
  const [videos, setVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Videos");
  const [loading, setLoading] = useState(true);

  // Modal state
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Fetch videos
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const res = await apiRequest("/videos", {
          method: "GET",
          includeAuth: true,
        });

        const videosList = res?.videos || res?.data?.videos || [];

        setVideos(
          Array.isArray(videosList)
            ? videosList.filter((v) => v.status === "published")
            : []
        );
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch videos");
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  // Filter videos
  const filteredVideos = videos.filter((video) => {
    const s = searchTerm.toLowerCase();
    const matchesSearch = video.title.toLowerCase().includes(s);
    const matchesCategory =
      selectedCategory === "All Videos" || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle download
  const handleDownload = async (video) => {
    try {
      const safeTitle = video.title.replace(/[^a-zA-Z0-9-_ ]/g, "");

      const res = await apiRequest(`/videos/download/${video._id}`, {
        method: "GET",
        includeAuth: true,
        responseType: "blob",
      });

      const blob = res;
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${safeTitle}.mp4`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      // ✅ Show success modal
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 3000);
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Download failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 font-sans relative">
      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-black bg-opacity-50 absolute inset-0"></div>
          <div className="bg-white rounded-lg p-6 shadow-lg relative z-50 w-80 text-center">
            <h3 className="text-green-600 text-lg font-bold mb-2">Success!</h3>
            <p className="text-gray-700">Video downloaded successfully.</p>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
          <Video className="w-6 h-6 text-sky-700" /> Video Lectures
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Download and watch educational videos and training sessions on child welfare
        </p>
      </div>

      {/* SEARCH & FILTER */}
      <div className="sticky top-0 bg-gray-50 z-0 py-4 mb-6 rounded-xl shadow-md px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 justify-center">
          <input
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border rounded-md w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold transition ${
                selectedCategory === cat.name
                  ? "bg-sky-700 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-sky-100"
              }`}
            >
              <cat.icon className={`w-4 h-4 ${cat.color}`} />
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* COUNT */}
      {loading ? (
        <p className="text-center text-gray-500">Loading videos...</p>
      ) : (
        <p className="text-gray-700 mb-4">{filteredVideos.length} videos available</p>
      )}

      {/* VIDEO LISTS */}
      {categories
        .filter(cat => cat.name !== "All Videos" && filteredVideos.some(v => v.category === cat.name))
        .map((cat) => {
          const videosInCategory = filteredVideos.filter(v => v.category === cat.name);
          if (videosInCategory.length === 0) return null;

          return (
            <div key={cat.name} className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold mb-4 text-gray-800">
                <cat.icon className={`w-5 h-5 ${cat.color}`} /> {cat.name}
              </h2>

              <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {videosInCategory.map((video) => (
                  <div
                    key={video._id}
                    className="relative z-30 bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <h3 className="font-semibold text-lg mb-1">{video.title}</h3>
                    <p className="text-sm text-gray-500">{video.category}</p>

                    <button
                      onClick={() => handleDownload(video)}
                      className="mt-2 inline-block bg-blue-600 text-white font-semibold text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Download Video
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

      {filteredVideos.length === 0 && !loading && (
        <p className="text-center text-gray-500">No published videos found</p>
      )}
    </div>
  );
}
