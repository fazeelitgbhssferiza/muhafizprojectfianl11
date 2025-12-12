"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

export default function EditComplaintPage() {
  const router = useRouter();
  const { id } = useParams();

  const complaintId = Array.isArray(id) ? id[0] : id;

  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // ---------------- FETCH SINGLE COMPLAINT ----------------
  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await apiRequest(`/reports/${complaintId}`, {
          method: "GET",
          includeAuth: true,
        });

        // Backend might return object inside data, payload, or report
        const fetchedComplaint =
          res?.data || res?.payload || res?.report || null;

        if (fetchedComplaint) {
          setComplaint(fetchedComplaint);
          setStatus(fetchedComplaint.status || "Pending");
        } else {
          setError("Complaint not found.");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch complaint details.");
      } finally {
        setLoading(false);
      }
    };

    if (complaintId) fetchComplaint();
  }, [complaintId]);

  // ---------------- UPDATE COMPLAINT ----------------
  const handleUpdate = async () => {
    setError("");
    setSuccessMsg("");

    try {
      const payload = { ...complaint, status };

      const res = await apiRequest(`/reports/updateReport/${complaintId}`, {
        method: "PUT",
        data: payload,
        includeAuth: true,
      });

      if (res) {
        setSuccessMsg("Complaint updated successfully.");
        setTimeout(() => {
          router.push("/AdminDashboard/Complaints-Management");
        }, 1500);
      }
    } catch (err) {
      console.error(err);
      setError("Update failed. Please try again.");
    }
  };

  if (loading)
    return <p className="text-center mt-4 text-gray-500">Loading...</p>;

  if (!complaint)
    return (
      <p className="text-center mt-4 text-red-600">Complaint not found.</p>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
        {/* Back Button */}
        <button
          onClick={() =>
            router.push("/AdminDashboard/Complaints-Management")
          }
          className="flex items-center text-gray-600 hover:text-black mb-4"
        >
          <FaArrowLeft className="mr-2" /> Back
        </button>

        <h1 className="text-xl font-bold mb-4 text-blue-700">
          Edit Complaint
        </h1>

        {/* Success Message */}
        {successMsg && (
          <div className="text-green-600 flex items-center mb-3 font-semibold">
            <FaCheckCircle className="mr-2" /> {successMsg}
          </div>
        )}

        {/* Complaint Type */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">Complaint Type</label>
          <input
            type="text"
            value={complaint.complaintType || "N/A"}
            readOnly
            className="w-full border p-2 rounded bg-gray-100"
          />
        </div>

        {/* Status Dropdown */}
        <label className="block font-semibold">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="Pending">Pending</option>
          <option value="Active">Active</option>
          <option value="Resolved">Resolved</option>
        </select>

        {/* Update Button */}
        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
        >
          Update Complaint
        </button>

        {/* Error Message */}
        {error && <p className="text-red-600 text-center mt-3">{error}</p>}
      </div>
    </div>
  );
}
