"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaBook, FaUser, FaTags, FaLanguage, FaUpload, FaCheck } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function UploadBookForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "Computer Sc.",
    language: "English",
    status: "available",
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const languages = ["English", "Urdu", "Arabic", "Pashto"];
  const categories = ["Child Rights", "Child Protection", "Education", "Women Empowerment","Parenting","Legal","Health","Training"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setMessage("Only PDF files are allowed");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a PDF file to upload");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("author", form.author);
      formData.append("category", form.category);
      formData.append("language", form.language);
      formData.append("status", form.status.toLowerCase());
      formData.append("file", file);

      const res = await apiRequest("/books/uploadBook", {
        method: "POST",
        data: formData,
        formData: true,
        includeAuth: true, // 🔥 REQUIRED
      });

      setMessage(res?.message || "Book uploaded successfully!");

      // Reset form
      setForm({
        title: "",
        author: "",
        category: "Computer Sc.",
        language: "English",
        status: "available",
      });
      setFile(null);

      router.push("/AdminDashboard/Ebooks-Management");

    } catch (err) {
      console.error(err);
      setMessage(err.message || "Error uploading book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
        <FaBook /> Upload New Book
      </h2>

      {message && <p className="mb-4 text-blue-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Title + Author */}
        {[{ icon: FaBook, name: "title", placeholder: "Title" },
          { icon: FaUser, name: "author", placeholder: "Author" }
        ].map((field) => (
          <div key={field.name} className="flex items-center gap-2">
            <field.icon className="text-gray-500" />
            <input
              type="text"
              name={field.name}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded"
            />
          </div>
        ))}

        {/* Category */}
        <div className="flex items-center gap-2">
          <FaTags className="text-gray-500" />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Language */}
        <div className="flex items-center gap-2">
          <FaLanguage className="text-gray-500" />
          <select
            name="language"
            value={form.language}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <FaCheck className="text-gray-500" />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>

        {/* File Upload */}
        <div className="flex items-center gap-2">
          <FaUpload className="text-gray-500" />
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="w-full"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          {loading ? "Uploading..." : <><FaUpload /> Upload Book</>}
        </button>
      </form>
    </div>
  );
}
