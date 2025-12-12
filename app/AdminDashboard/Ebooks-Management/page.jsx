"use client";

import { useEffect, useState } from "react";
import { FaTrash, FaExclamationTriangle, FaTimes, FaEdit, FaBook } from "react-icons/fa";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";

export default function EBooksManagementPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Fetch all books
  const fetchBooks = async () => {
    try {
      const res = await apiRequest("/books", {
        method: "GET",
        includeAuth: true,
      });

      const booksList = res?.books || res?.data?.books || [];
      setBooks(Array.isArray(booksList) ? booksList : []);
    } catch (error) {
      console.error("Fetch books error:", error);
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete modal
  const openDeleteModal = (id, title) => {
    setDeleteId(id);
    setDeleteName(title);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      setDeleting(true);
      await apiRequest(`/books/deleteBook/${deleteId}`, {
        method: "DELETE",
        includeAuth: true,
        successMessage: `${deleteName} deleted successfully`,
      });
      setShowModal(false);
      setLoading(true);
      await fetchBooks();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete book");
    } finally {
      setDeleting(false);
    }
  };

  // Status background color
  const getStatusBg = (status) => (status === "published" ? "bg-green-600" : "bg-red-600");

  // Summary counts
  const totalBooks = books.length;
  const publishedCount = books.filter(b => b.status === "published").length;
  const unpublishedCount = books.filter(b => b.status !== "published").length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-3 sm:p-4 md:p-6">
      {/* HEADER */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
          E-Books Management
        </h1>

        <Link href="/AdminDashboard/Ebooks-Management/UploadBookForm">
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">
            Add E-Book
          </button>
        </Link>
      </header>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-3 p-4 bg-orange-500 text-white rounded-lg shadow-md">
          <FaBook className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Total Books</h2>
            <p className="text-2xl sm:text-3xl font-bold">{totalBooks}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-green-600 text-white rounded-lg shadow-md">
          <FaBook className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Published</h2>
            <p className="text-2xl sm:text-3xl font-bold">{publishedCount}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-red-600 text-white rounded-lg shadow-md">
          <FaBook className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Unpublished</h2>
            <p className="text-2xl sm:text-3xl font-bold">{unpublishedCount}</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {loading ? (
          <p className="text-center text-gray-600">Loading books...</p>
        ) : books.length === 0 ? (
          <p className="text-center text-gray-600">No books found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  {["Title", "Author", "Category", "Language", "Status", "Actions"].map(
                    (head) => (
                      <th
                        key={head}
                        className="px-4 py-2 text-left text-sm font-medium text-gray-700 whitespace-nowrap"
                      >
                        {head}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {books.map((book) => (
                  <tr key={book._id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-2">{book.title}</td>
                    <td className="px-4 py-2">{book.author}</td>
                    <td className="px-4 py-2">{book.category}</td>
                    <td className="px-4 py-2">{book.language}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-3 py-1 rounded text-white text-xs ${getStatusBg(book.status)}`}
                      >
                        {book.status}
                      </span>
                    </td>

                    <td className="px-4 py-2 flex items-center gap-3">
                      {/* Edit Button */}
                      <Link
                        href={`/AdminDashboard/Ebooks-Management/EditBookPage/${book._id}`}
                        className="text-green-600 hover:text-green-800"
                        title="Edit"
                      >
                        <FaEdit />
                      </Link>

                      {/* Delete Button */}
                      <FaTrash
                        className="text-red-600 cursor-pointer hover:scale-110 transition"
                        onClick={() => openDeleteModal(book._id, book.title)}
                      />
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

      {/* DELETE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm animate-fadeIn">
            <div className="flex items-center gap-3 mb-4">
              <FaExclamationTriangle className="text-red-500 text-2xl" />
              <h2 className="text-lg font-bold">Confirm Delete</h2>
            </div>

            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <b>{deleteName}</b>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className={`px-4 py-2 bg-red-600 text-white rounded-lg flex items-center gap-1 hover:bg-red-700 transition ${
                  deleting ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                <FaTrash /> {deleting ? "Deleting..." : "Yes"}
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 flex items-center gap-1"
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
