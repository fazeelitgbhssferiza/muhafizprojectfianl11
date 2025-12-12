"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";

import {
  FaArrowLeft,
  FaSave,
  FaSpinner,
  FaCheck,
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaIdCard,
  FaBook,
} from "react-icons/fa";

export default function BookingEditPage() {
  const router = useRouter();
  const { id } = useParams();
  const bookingId = Array.isArray(id) ? id[0] : id;

  const [form, setForm] = useState({
    name: "",
    fname: "",
    cnic: "",
    phone: "",
    whatsapp: "",
    qualification: "",
    service: "",
    address: "",
    province: "",
    division: "",
    district: "",
    tehsil: "",
    status: "pending",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successModal, setSuccessModal] = useState(false);

  // ---------------- FETCH BOOKING ----------------
  useEffect(() => {
    if (!bookingId) return;

    const fetchBooking = async () => {
      try {
        const res = await apiRequest(`/bookings/${bookingId}`, {
          method: "GET",
          includeAuth: true,
        });

        console.log("BOOKING RESPONSE:", res);

        if (!res || res.status !== "success" || !res.booking) {
          setError("Failed to load booking");
          setLoading(false);
          return;
        }

        // Remove unwanted fields
        const { _id, createdAt, updatedAt, __v, ...clean } = res.booking;

        setForm((prev) => ({
          ...prev,
          ...clean,
          status: clean.status || "pending",
        }));
      } catch (err) {
        console.error(err);
        setError("Error fetching booking");
      }

      setLoading(false);
    };

    fetchBooking();
  }, [bookingId]);

  // ---------------- UPDATE BOOKING ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      // Use FormData for multipart/form-data
      const formData = new FormData();
      for (const key in form) {
        formData.append(key, form[key]);
      }

      const res = await apiRequest(`/bookings/updateBooking/${bookingId}`, {
        method: "PUT",
        includeAuth: true,
        data: formData,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (!res || !res.success) {
        setError("Failed to update booking");
        setSaving(false);
        return;
      }

      setSuccessModal(true);
    } catch (err) {
      console.error(err);
      setError("Update failed");
    }

    setSaving(false);
  };

  const handleModalOk = () => {
    setSuccessModal(false);
    router.push("/AdminDashboard/ServiceBooiking-Management");
  };

  // ---------------- LOADING STATE ----------------
  if (loading)
    return (
      <div className="flex justify-center py-10 text-gray-600">
        <FaSpinner className="animate-spin text-3xl" />
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-700 mb-4"
      >
        <FaArrowLeft /> Back
      </button>

      <h1 className="text-xl font-bold mb-4 text-center">Edit Booking</h1>

      {error && (
        <p className="text-red-600 bg-red-100 p-2 rounded mb-3 text-center">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* List of fields */}
        {[
          { key: "name", label: "Name", icon: <FaUser /> },
          { key: "fname", label: "Father Name", icon: <FaUser /> },
          { key: "cnic", label: "CNIC", icon: <FaIdCard /> },
          { key: "phone", label: "Phone", icon: <FaPhone /> },
          { key: "whatsapp", label: "Whatsapp", icon: <FaPhone /> },
          { key: "qualification", label: "Qualification", icon: <FaBook /> },
          { key: "service", label: "Service", icon: <FaBook /> },
          { key: "address", label: "Address", icon: <FaMapMarkerAlt /> },
          { key: "province", label: "Province", icon: <FaMapMarkerAlt /> },
          { key: "division", label: "Division", icon: <FaMapMarkerAlt /> },
          { key: "district", label: "District", icon: <FaMapMarkerAlt /> },
          { key: "tehsil", label: "Tehsil", icon: <FaMapMarkerAlt /> },
        ].map((field) => (
          <div key={field.key}>
            <label className="font-semibold flex items-center gap-2">
              {field.icon} {field.label}
            </label>

            <input
              type="text"
              value={form[field.key]}
              disabled
              className="w-full border p-2 rounded bg-gray-100 cursor-not-allowed"
            />
          </div>
        ))}

        {/* Status Dropdown (Editable) */}
        <div>
          <label className="font-semibold">Status</label>
          <select
            value={form.status}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, status: e.target.value }))
            }
            className="w-full border p-2 rounded"
          >
            <option value="pending">Pending</option>
            <option value="selected">Selected</option>
          </select>
        </div>

        {/* Update Button */}
        <button
          disabled={saving}
          className="w-full bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-2 hover:bg-blue-700"
        >
          {saving ? (
            <FaSpinner className="animate-spin" />
          ) : (
            <>
              <FaSave /> Update Booking
            </>
          )}
        </button>
      </form>

      {/* ---------------- SUCCESS MODAL ---------------- */}
      {successModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center space-y-4">
            <div className="text-green-600 text-4xl flex justify-center">
              <FaCheck />
            </div>
            <p className="text-gray-700 font-semibold">
              Booking Updated Successfully!
            </p>
            <button
              onClick={handleModalOk}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <FaCheck /> OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
