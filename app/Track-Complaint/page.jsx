"use client";

import { useState } from "react";
import { apiRequest } from "@/app/authservice/page";
import { FaHome } from "react-icons/fa";
import Link from "next/link";

export default function TrackComplaint() {
  const [victimName, setVictimName] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFind = async () => {
    setLoading(true);
    setMessage("");
    setComplaints([]);

    if (!victimName) {
      setMessage("Please enter your name.");
      setLoading(false);
      return;
    }

    try {
      const res = await apiRequest(
        `/reports/trackVictim/${encodeURIComponent(victimName)}`,
        { method: "GET", includeAuth: true }
      );

      const reportsArray = Array.isArray(res?.reports) ? res.reports : [];

      if (!reportsArray.length) {
        setMessage("Not Found Record");
      } else {
        setComplaints(
          reportsArray.map((c) => ({
            id: c.TrackingId || "N/A",
            victimName: c.victimName || "N/A",
            victimAddress: c.address || "N/A",
            status: c.status || "Pending",
          }))
        );
      }
    } catch (err) {
      console.error("API error:", err);
      setMessage("Not Found Record");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between w-full max-w-md mb-4">
        <h1 className="text-2xl font-bold text-blue-700">Track Your Complaint</h1>
        <Link
          href="/"
          className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700"
        >
          <FaHome />
          <span className="text-sm">Back To Home</span>
        </Link>
      </header>

      {/* Name Input */}
      <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md mb-4">
        <input
          type="text"
          placeholder="Enter victim name"
          className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={victimName}
          onChange={(e) => setVictimName(e.target.value)}
        />
        <button
          onClick={handleFind}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Searching..." : "Find"}
        </button>
      </div>

      {/* Message */}
      {message && <p className="text-center text-red-600 mb-4">{message}</p>}

      {/* Complaints Table */}
      {complaints.length > 0 && (
        <div className="overflow-x-auto w-full max-w-3xl bg-white rounded-lg shadow-md">
          <table className="min-w-full divide-y divide-gray-300 text-sm">
            <thead className="bg-gray-100">
              <tr>
                {["Tracking ID", "Victim Name", "Address", "Status"].map((head) => (
                  <th
                    key={head}
                    className="px-4 py-2 text-left font-medium text-gray-700"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {complaints.map((c, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{c.id}</td>
                  <td className="px-4 py-2">{c.victimName}</td>
                  <td className="px-4 py-2">{c.victimAddress}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-white text-[10px] ${
                        c.status.toLowerCase() === "active"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
