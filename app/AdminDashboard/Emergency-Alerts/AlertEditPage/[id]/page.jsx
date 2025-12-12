"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

export default function AlertEditPage() {
  const router = useRouter();
  const params = useParams();
  const alertId = params.id;

  const [alert, setAlert] = useState(null);
  const [priority, setPriority] = useState("Normal");
  const [status, setStatus] = useState("Pending"); // default Pending
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Fetch alert details
  useEffect(() => {
    const fetchAlert = async () => {
      try {
        const res = await apiRequest(`/emergencies/${alertId}`, {
          method: "GET",
          includeAuth: true,
          timeout: 30000,
        });
        if (res?.data) {
          setAlert(res.data);
          setPriority(res.data.priority || "Normal");
          setStatus(res.data.status || "Pending");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch alert details.");
      }
      setLoading(false);
    };

    if (alertId) fetchAlert();
  }, [alertId]);

  // Update alert
  const handleUpdate = async () => {
    if (!priority || !status) {
      setError("Priority and Status are required.");
      return;
    }

    try {
      // Include all existing fields, overwrite priority and status
      const updateData = { ...alert, priority, status };

      const res = await apiRequest(`/emergencies/updateEmergency/${alertId}`, {
        method: "PUT",
        data: updateData, // use data, not body
        includeAuth: true,
        timeout: 30000,
      });

      if (res) {
        setSuccessMsg("Alert Edit Successfully updated.");
        setTimeout(() => router.push("/AdminDashboard/Emergency-Alerts"), 1500);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to update alert. Backend returned an error.");
    }
  };

  if (loading)
    return <p className="text-center mt-4 text-gray-600">Loading...</p>;
  if (error)
    return <p className="text-center mt-4 text-red-600 font-semibold">{error}</p>;

  if (!alert) return null;

  return (
    <div className="flex justify-center p-4 bg-gray-50 min-h-screen">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6">
        <div className="flex items-center mb-6">
          <button
            onClick={() => router.push("/AdminDashboard/Emergency-Alerts")}
            className="text-gray-600 hover:text-gray-900 mr-2"
          >
            <FaArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">Edit Alert</h1>
        </div>

        {successMsg && (
          <div className="flex items-center text-green-600 mb-4 font-semibold">
            <FaCheckCircle className="mr-2" /> {successMsg}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Normal">Normal</option>
            <option value="Medium">Medium</option>
            <option value="Top">Top</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Pending">Pending</option>
            <option value="Active">Active</option>
          </select>
        </div>

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Update Alert
        </button>
      </div>
    </div>
  );
}
