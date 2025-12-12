"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Megaphone,
  Calendar,
  FileText,
  Flag,
  CheckCircle,
  Users,
  BookOpen,
  Bell,
} from "lucide-react";
import { apiRequest } from "../authservice/page"; // adjust path

const newsCategories = [
  { title: "All News", key: "all", icon: FileText },
  { title: "Announcements", key: "announcements", icon: Flag },
  { title: "Events", key: "events", icon: Calendar },
  { title: "Campaigns", key: "campaigns", icon: Megaphone },
  { title: "Policies", key: "policies", icon: CheckCircle },
  { title: "Success Stories", key: "success", icon: Users },
  { title: "Workshops", key: "workshops", icon: BookOpen },
];

const categoryColors = {
  announcements: "#F59E0B",
  events: "#4F46E5",
  campaigns: "#F97316",
  policies: "#10B981",
  success: "#DB2777",
  workshops: "#EF4444",
  all: "#3B82F6",
};

export default function NewsUpdatesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [itemsToShow, setItemsToShow] = useState(10);

  // ---------------- Fetch news ----------------
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await apiRequest("/news", { method: "GET", includeAuth: true });
        if (res?.data) {
          const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
          setNewsItems(sorted);
        }
      } catch (error) {
        console.error("Failed to fetch news:", error);
        setNewsItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  // ---------------- Filter news by category ----------------
  const filteredNews =
    activeCategory === "all"
      ? newsItems
      : newsItems.filter(
          (item) =>
            item.category &&
            item.category.toLowerCase() === activeCategory.toLowerCase()
        );

  // ---------------- Format date ----------------
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB"); //  DD-MM-YYYY
  };

  const handleViewMore = () => setItemsToShow((prev) => prev + 10);

  return (
    <div className="font-sans bg-gray-50 min-h-screen text-gray-800 p-4 sm:p-6 md:p-8">
      
      {/* Hero Section */}
      <section className="bg-blue-900 py-8 sm:py-12 text-center px-4 rounded-lg shadow-md">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
          News & Updates
        </h1>
        <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Stay informed about our latest initiatives, events, and success stories
        </p>
      </section>

      {/* Category Tabs */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-2 sm:px-4">
        <div className="flex flex-wrap justify-center gap-3 mb-4">
          {newsCategories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setItemsToShow(10);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-colors duration-300 text-sm sm:text-base ${
                  activeCategory === cat.key
                    ? "bg-blue-700 text-white border-blue-700"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
                }`}
              >
                <IconComponent size={18} color={categoryColors[cat.key]} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* News Table */}
      <section className="overflow-x-auto max-w-7xl mx-auto px-2 sm:px-4">
        {loading ? (
          <div className="text-center text-gray-500 py-20 flex flex-col items-center gap-2">
            <Bell size={40} className="text-gray-400" />
            Loading news...
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center text-gray-500 py-20 flex flex-col items-center gap-2">
            <FileText size={40} className="text-gray-400" />
            No news items found in this category
          </div>
        ) : (
          <>
            <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left text-sm sm:text-base">Title</th>
                  <th className="px-4 py-2 text-left text-sm sm:text-base">Category</th>
                  <th className="px-4 py-2 text-left text-sm sm:text-base">Date</th>
                  <th className="px-4 py-2 text-left text-sm sm:text-base">Description</th>
                </tr>
              </thead>
              <tbody>
                {filteredNews.slice(0, itemsToShow).map((item) => (
                  <tr
                    key={item._id}
                    className="border-b last:border-b-0 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-2 text-sm sm:text-base font-medium">
                      {item.title}
                    </td>

                    <td className="px-4 py-2 text-sm sm:text-base">
                      <span
                        className="inline-flex items-center justify-center rounded-full text-white font-semibold text-xs sm:text-sm w-28 h-8"
                        style={{
                          backgroundColor:
                            categoryColors[item.category?.toLowerCase()] || "#3B82F6",
                        }}
                      >
                        {item.category}
                      </span>
                    </td>

                    <td className="px-4 py-2 text-sm sm:text-base">
                      {formatDate(item.date)}
                    </td>

                    <td className="px-4 py-2 text-sm sm:text-base line-clamp-2">
                      <Link
                        href={`/NewsUpdates/NewsDetailsPage/${item._id}`}
                        className="text-blue-600 hover:underline"
                        target="_blank"
                      >
                        {item.description}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {itemsToShow < filteredNews.length && (
              <div className="text-center mt-4">
                <button
                  onClick={handleViewMore}
                  className="px-6 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-500 transition-colors text-sm sm:text-base"
                >
                  View More
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
