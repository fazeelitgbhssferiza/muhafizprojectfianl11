"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaArrowLeft } from "react-icons/fa";

export default function NewsDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------- FETCH NEWS DETAILS ----------------
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await apiRequest(`/news/${id}`, {
          method: "GET",
          includeAuth: true,
          timeout: 30000,
        });

        const newsData = res?.data || res?.payload || res?.news;

        if (newsData) {
          setNews(newsData);
        } else {
          setError("News not found.");
        }
      } catch (err) {
        console.error("News fetch error:", err);
        setError("Failed to load news details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchNews();
  }, [id]);

  // ---------------- UI STATES ----------------
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );

  if (!news) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      {/* Back Button */}
      <button
        onClick={() => router.push("/NewsUpdates")}
        className="flex items-center gap-2 text-blue-700 hover:text-blue-500 mb-6"
      >
        <FaArrowLeft size={18} />
        Back
      </button>

      {/* News Card */}
      <div className="bg-white rounded-xl shadow-lg max-w-3xl mx-auto overflow-hidden">
        {/* Image */}
        {news.image ? (
          <img
            src={news.image}
            className="w-full h-64 sm:h-80 md:h-96 object-cover"
            alt={news.title}
          />
        ) : (
          <div className="w-full h-64 sm:h-80 md:h-96 bg-gray-200 flex items-center justify-center text-gray-500">
            No Image Available
          </div>
        )}

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-900">
            {news.title}
          </h1>

          {/* Category & Date */}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-sm sm:text-base text-gray-500">
            {news.category && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                {news.category}
              </span>
            )}
            {news.date && (
              <span>
                {new Date(news.date).toLocaleDateString("en-GB")}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-5 text-gray-700 leading-relaxed text-base sm:text-lg md:text-xl whitespace-pre-line">
            {news.description}
          </p>
        </div>
      </div>
    </div>
  );
}
