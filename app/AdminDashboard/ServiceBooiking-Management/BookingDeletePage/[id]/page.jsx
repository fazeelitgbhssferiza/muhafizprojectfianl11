"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { FaTrash, FaArrowLeft, FaSpinner, FaCheck } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function BookingDeletePage() {
  const router = useRouter();
  const { id } = useParams();
  const bookingId = Array.isArray(id) ? id[0] : id;

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [deleted, setDeleted] = useState(false);

  // ---------------------------------------------------
  // FETCH BOOKING DETAILS BEFORE DELETE
  // ---------------------------------------------------
  useEffect(() => {
    if (!bookingId) return;

    const fetchBooking = async () => {
      try {
        const res = await apiRequest(`/bookings/${bookingId}`, {
          method: "GET",
          includeAuth: true,
        });

        if (res?.booking) {
          setBooking(res.booking);
        } else if (res?.data) {
          setBooking(res.data);
        } else {
          setError("Booking not found");
        }
      } catch (err) {
        setError("Failed to load booking.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  // ---------------------------------------------------
  // DELETE FUNCTION
  // ---------------------------------------------------
  const handleDelete = async () => {
    setDeleting(true);
    setError("");

    try {
      const res = await apiRequest(`/bookings/deleteBooking/${bookingId}`, {
        method: "DELETE",
        includeAuth: true,
      });

      if (res?.status === "success" || res?.success === true) {
        setDeleted(true);
        setTimeout(() => router.push("/AdminDashboard/ServiceBooiking-Management"), 1500);
      } else {
        setError(res?.message || "Delete failed");
      }
    } catch (err) {
      setError("Server error while deleting");
    } finally {
      setDeleting(false);
    }
  };

  // ---------------------------------------------------
  // UI
  // ---------------------------------------------------
  if (loading) {
    return (
      <div className="p-6 text-center">
        <FaSpinner className="animate-spin text-4xl mx-auto text-gray-600" />
        <p className="mt-2">Loading booking...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600">
        <p>{error}</p>
        <button
          onClick={() => router.back()}
          className="mt-4 px-4 py-2 bg-gray-700 text-white rounded"
        >
          <FaArrowLeft className="inline mr-2" />
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-2 text-blue-600"
      >
        <FaArrowLeft /> Back
      </button>

      <h2 className="text-2xl font-bold mb-4 text-red-600">
        Delete Booking Confirmation
      </h2>

      <div className="bg-white shadow rounded p-4 border">
        <p><strong>Name:</strong> {booking?.name}</p>
        <p><strong>Father Name:</strong> {booking?.fname}</p>
        <p><strong>Phone:</strong> {booking?.phone}</p>
        <p><strong>Service:</strong> {booking?.service}</p>
      </div>

      {deleted ? (
        <div className="bg-green-200 text-green-800 p-3 rounded mt-4 flex items-center gap-2">
          <FaCheck /> Booking deleted successfully!
        </div>
      ) : (
        <>
          {error && (
            <div className="bg-red-200 text-red-800 p-3 rounded mt-4">
              {error}
            </div>
          )}

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="mt-6 w-full bg-red-600 text-white py-3 rounded flex items-center justify-center gap-2"
          >
            {deleting ? (
              <>
                <FaSpinner className="animate-spin" /> Deleting...
              </>
            ) : (
              <>
                <FaTrash /> Delete Booking
              </>
            )}
          </button>
        </>
      )}
    </div>
  );
}
