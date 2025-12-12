"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  FaBookOpen,
  FaUserCheck,
  FaShieldAlt,
  FaGraduationCap,
  FaHeart,
  FaBook,
  FaFileAlt,
  FaGlobe,
  FaDownload,
} from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

const bookCategories = [
  { title: "All Books", key: "all", icon: FaBookOpen },
  { title: "Child Rights", key: "child rights", icon: FaUserCheck },
  { title: "Child Protection", key: "child protection", icon: FaShieldAlt },
  { title: "Education", key: "education", icon: FaGraduationCap },
  { title: "Women Empowerment", key: "women empowerment", icon: FaHeart },
  { title: "Parenting", key: "parenting", icon: FaBook },
  { title: "Legal", key: "legal", icon: FaFileAlt },
  { title: "Health", key: "health", icon: FaGlobe },
  { title: "Training", key: "training", icon: FaGraduationCap },
];

const categoryColors = {
  "child rights": "#A855F7",
  "child protection": "#EF4444",
  education: "#22C55E",
  "women empowerment": "#EC4899",
  parenting: "#FACC15",
  legal: "#6366F1",
  health: "#14B8A6",
  training: "#F97316",
  all: "#3B82F6",
};

export default function EbookLibrary() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await apiRequest("/books", { method: "GET", includeAuth: true });
        const booksList = res?.books || res?.data?.books || [];
        setBooks(Array.isArray(booksList) ? booksList : []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch books");
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  // Filter books by status, category and search
  const displayedBooks = books
    .filter(book => book.status === "published") // ✅ only published
    .filter(book =>
      activeCategory === "all" ? true : book.category?.toLowerCase() === activeCategory.toLowerCase()
    )
    .filter(book =>
      book.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // ---------------- Download PDF ----------------
  const handleDownload = async (book) => {
    if (!book.file) {
      toast.error("PDF file not available");
      return;
    }

    try {
      const response = await fetch(book.file);
      if (!response.ok) throw new Error("Failed to fetch PDF");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${book.title || "book"}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to download PDF");
    }
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen text-gray-800 p-4 sm:p-6 md:p-8">
      {/* Hero */}
      <section className="bg-blue-900 py-8 sm:py-12 text-center px-4 rounded-lg shadow-md">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-2">
          <FaBookOpen /> E-Book Library
        </h1>
        <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Access educational resources and publications on child protection
        </p>
      </section>

      {/* Search */}
      <div className="flex justify-center my-6">
        <input
          type="text"
          placeholder="Search books..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border rounded-md w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-2 mb-6 text-xs sm:text-sm">
        {bookCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full border transition-colors duration-300 ${
                activeCategory === cat.key
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
              }`}
            >
              <Icon size={14} color={categoryColors[cat.key]} />
              <span className="truncate">{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Books Grid */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4">
        {loading ? (
          <div className="text-center text-gray-500 py-20 flex flex-col items-center gap-2">
            <FaBookOpen size={40} className="text-gray-400" />
            Loading books...
          </div>
        ) : displayedBooks.length === 0 ? (
          <div className="text-center text-gray-500 py-20 flex flex-col items-center gap-2">
            <FaBookOpen size={40} className="text-gray-400" />
            No books found
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedBooks.map((book) => (
              <div
                key={book._id}
                className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <h3 className="font-semibold text-lg mb-1">{book.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{book.category}</p>
                <button
                  onClick={() => handleDownload(book)}
                  className="mt-2 inline-flex items-center gap-2 justify-center bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                  <FaDownload /> Download PDF
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
