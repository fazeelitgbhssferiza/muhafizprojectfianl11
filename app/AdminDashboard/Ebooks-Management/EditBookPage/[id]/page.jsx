"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-hot-toast";

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams();
  const bookId = params?.id;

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

  const [book, setBook] = useState(null);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "Child Rights",
    language: "",
    status: "pending",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  // Fetch book
  const fetchBook = async () => {
    try {
      setLoading(true);
      const res = await apiRequest(`/books/${bookId}`, {
        method: "GET",
        includeAuth: true,
      });

      if (!res?.book) {
        toast.error("Book not found");
        setBook(null);
        return;
      }

      setBook(res.book);

      // Populate form with fetched book data
      setForm({
        title: res.book.title || "",
        author: res.book.author || "",
        category: res.book.category || "Child Rights",
        language: res.book.language || "",
        status: res.book.status || "pending",
      });
    } catch (error) {
      console.error("Error fetching book:", error);
      toast.error("Failed to fetch book details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (bookId) fetchBook();
  }, [bookId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Update book
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!bookId) {
      toast.error("Invalid book ID");
      return;
    }

    try {
      setUpdating(true);

      const payload = {
        title: form.title,
        author: form.author,
        category: form.category,
        language: form.language,
        status: form.status,
      };

      await apiRequest(`/books/updateBook/${bookId}`, {
        method: "PUT",
        data: payload,
        includeAuth: true,
        headers: { "Content-Type": "application/json" },
        successMessage: "Book updated successfully",
      });

      setSuccessModal(true);
      fetchBook(); // Refresh after update
    } catch (error) {
      console.error("Error updating book:", error);
      const msg =
        error?.response?.data?.message ||
        error.message ||
        "Failed to update book";
      toast.error(msg);
    } finally {
      setUpdating(false);
    }
  };

  const closeModal = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/Ebooks-Management");
  };

  if (loading) return <p className="p-4 text-center">Loading book details...</p>;
  if (!book) return <p className="p-4 text-center">Book not found.</p>;

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => router.push("/AdminDashboard/Ebooks-Management")}
        className="flex items-center gap-2 text-blue-600 mb-4 hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-6">Edit Book</h1>

      <form onSubmit={handleUpdate} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        {/* Title */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Author */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Author</label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Language */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Language</label>
          <input
            type="text"
            name="language"
            value={form.language}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* File / Link (Read-only) */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Book File / Link</label>
          <a
            href={book.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border px-3 py-2 rounded bg-gray-100 cursor-pointer text-blue-600 hover:underline"
          >
            {book.fileUrl ? "Download/View File" : "No file available"}
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={updating}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex justify-center"
        >
          {updating ? "Updating..." : "Update Book"}
        </button>
      </form>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full relative">
            <h2 className="text-xl font-semibold mb-2 text-green-600">
              Book Updated Successfully!
            </h2>
            <p className="mb-4">All editable fields have been updated.</p>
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
