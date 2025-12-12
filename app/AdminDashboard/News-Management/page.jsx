"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaNewspaper } from "react-icons/fa";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";

export default function NewsManagementPage() {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Track which rows are expanded
  const [expandedRows, setExpandedRows] = useState({});

  const toggleExpand = (idx) => {
    setExpandedRows((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  // Fetch news
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await apiRequest("/news", {
          method: "GET",
          includeAuth: true,
        });
        if (res?.data) setNewsItems(res.data);
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  // Card Data
  const summaryCard = {
    title: "News Articles",
    value: newsItems.length,
    sub: `${newsItems.filter(n => n.published === "Yes").length} published`,
    color: "orange",
    icon: <FaNewspaper className="text-2xl" />
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow-md p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
          News & Updates Management
        </h1>

        <Link href="/AdminDashboard/News-Management/NewsAddPage">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm sm:text-base hover:bg-blue-700">
            <FaPlus /> Add News
          </button>
        </Link>
      </header>

      {/* SUMMARY CARD */}
      <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className={`flex items-center gap-4 p-4 rounded-lg shadow-md bg-orange-400`}>
          <div className="p-3 bg-white rounded-full">{summaryCard.icon}</div>
          <div>
            <h2 className="text-lg font-semibold text-white">{summaryCard.title}</h2>
            <p className="text-2xl font-bold text-white">{summaryCard.value}</p>
            <p className="text-sm text-white">{summaryCard.sub}</p>
          </div>
        </div>
      </div>

      {/* MAIN TABLE */}
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {loading ? (
          <p className="text-gray-600">Loading news...</p>
        ) : newsItems.length === 0 ? (
          <p className="text-gray-600">No news available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  {["Title", "Category", "Description", "Published", "Date", "Actions"].map((head) => (
                    <th
                      key={head}
                      className="px-4 py-2 text-left text-sm sm:text-base font-medium text-gray-700 whitespace-nowrap"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-300">
                {newsItems.map((news, idx) => (
                  <tr key={news._id} className="hover:bg-gray-50 transition">

                    {/* TITLE (truncate + view more) */}
                    <td className="px-4 py-2 max-w-[150px] sm:max-w-[200px]">
                      <div
                        className={`${
                          expandedRows[`title-${idx}`]
                            ? "whitespace-normal break-words"
                            : "truncate whitespace-nowrap"
                        } text-gray-700`}
                      >
                        {news.title}
                      </div>

                      {news.title.length > 30 && (
                        <button
                          className="text-blue-600 text-xs hover:underline"
                          onClick={() => toggleExpand(`title-${idx}`)}
                        >
                          {expandedRows[`title-${idx}`]
                            ? "View Less"
                            : "View More"}
                        </button>
                      )}
                    </td>

                    {/* CATEGORY */}
                    <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                      {news.category}
                    </td>

                    {/* DESCRIPTION (truncate + view more) */}
                    <td className="px-4 py-2 max-w-[200px] sm:max-w-[250px]">
                      <div
                        className={`${
                          expandedRows[`desc-${idx}`]
                            ? "whitespace-normal break-words"
                            : "truncate whitespace-nowrap"
                        } text-gray-700`}
                      >
                        {news.description}
                      </div>

                      {news.description.length > 40 && (
                        <button
                          className="text-blue-600 text-xs hover:underline"
                          onClick={() => toggleExpand(`desc-${idx}`)}
                        >
                          {expandedRows[`desc-${idx}`]
                            ? "View Less"
                            : "View More"}
                        </button>
                      )}
                    </td>

                    {/* PUBLISHED */}
                    <td className="px-4 py-2 text-sm">
                      <span
                        className={`px-3 py-1 rounded-md text-white text-xs font-semibold
                          ${news.published === "Yes" ? "bg-green-600" : "bg-red-600"}`}
                      >
                        {news.published === "Yes" ? "Yes" : "No"}
                      </span>
                    </td>

                    {/* DATE */}
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {new Date(news.date).toLocaleDateString()}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-1 py-1 w-[30px] flex gap-8">
                      <Link
                        href={`/AdminDashboard/News-Management/NewsEditPage/${news._id}`}
                      >
                        <button
                          className="text-green-600 hover:text-green-800 text-sm"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                      </Link>

                      <Link
                        href={`/AdminDashboard/News-Management/NewsDeletePage/${news._id}`}
                      >
                        <button
                          className="text-red-600 hover:text-red-800 text-sm"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </Link>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-2 text-gray-500 text-sm">
          Swipe horizontally on small screens to see all columns.
        </p>
      </main>
    </div>
  );
}
