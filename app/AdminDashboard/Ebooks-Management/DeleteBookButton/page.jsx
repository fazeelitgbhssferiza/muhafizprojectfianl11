"use client";

import { useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";

export default function DeleteBookButton({ bookId, onDeleted }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this book?")) return;

    try {
      await apiRequest(`/books/deleteBook/${bookId}`, {
        method: "DELETE",
        includeAuth: true,
        successMessage: "Book deleted successfully!",
      });

      // Remove from UI if callback provided
      if (onDeleted) onDeleted(bookId);

      // Navigate to Ebook-management page
      router.push("/AdminDashboard/Ebooks-Management");
    } catch (err) {
      console.error("Delete book error:", err);

      const errorMessage =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete book";

      toast.error(errorMessage);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-600 text-white p-2 rounded hover:bg-red-700 transition"
    >
      Delete
    </button>
  );
}
