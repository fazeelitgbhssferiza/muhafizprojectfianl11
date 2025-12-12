"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaExclamationCircle, FaClipboardList } from "react-icons/fa";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";
import dayjs from "dayjs";

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRows, setExpandedRows] = useState({});
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("");

  const toggleExpand = (idx) =>
    setExpandedRows((prev) => ({ ...prev, [idx]: !prev[idx] }));

  // Fetch Complaints
  const fetchComplaints = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await apiRequest("/reports", {
        method: "GET",
        includeAuth: true,
      });

      const reportsArray =
        Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.payload)
          ? response.payload
          : Array.isArray(response?.reports)
          ? response.reports
          : [];

      const mapped = reportsArray.map((r) => ({
        _id: r._id,
        id: r.TrackingId || "N/A",
        type: r.complaintType || "N/A",
        location: r.address || "N/A",
        status: r.status || "Pending",
        date: r.createdAt ? dayjs(r.createdAt).format("YYYY-MM-DD") : "N/A",
      }));

      setComplaints(mapped);
      if (mapped.length === 0) setError("No complaints found.");
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load complaints.");
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user name
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const id = localStorage.getItem("userid");
        if (!id) return;

        const res = await apiRequest(`/users/login/${id}`, {
          method: "GET",
          includeAuth: true,
        });

        if (res?.data?.name) setUserName(res.data.name);
      } catch (err) {
        console.error("User fetch error:", err);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Summary cards
  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      sub: `${complaints.filter((c) => c.status === "Pending").length} pending`,
      color: "blue",
      icon: <FaClipboardList size={24} />,
    },
    {
      title: "Pending Complaints",
      value: complaints.filter((c) => c.status === "Pending").length,
      sub: "Need attention",
      color: "red",
      icon: <FaExclamationCircle size={24} />,
    },
    {
      title: "Active Complaints",
      value: complaints.filter((c) => c.status.toLowerCase() === "active").length,
      sub: "Currently active",
      color: "green",
      icon: <FaExclamationCircle size={24} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-3 sm:p-4 md:p-6 overflow-y-auto">
      {/* Header */}
      <header className="bg-white shadow-md p-4 mb-4 sticky top-0 z-20">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
          Complaints Management
        </h1>
        {userName && (
          <p className="text-sm text-gray-500 mt-1">
            Welcome, <span className="font-semibold">{userName}</span>
          </p>
        )}
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`flex items-center p-4 rounded-lg shadow-md text-white ${
              stat.color === "blue"
                ? "bg-blue-600"
                : stat.color === "red"
                ? "bg-red-600"
                : stat.color === "green"
                ? "bg-green-600"
                : "bg-gray-600"
            }`}
          >
            <div className="mr-3">{stat.icon}</div>
            <div>
              <p className="text-sm sm:text-base font-semibold">{stat.title}</p>
              <p className="text-lg sm:text-xl font-bold">{stat.value}</p>
              <p className="text-xs sm:text-sm">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Table */}
      <main className="flex-1">
        {loading ? (
          <p className="text-center text-gray-500">Loading complaints...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
            <table className="min-w-full divide-y divide-gray-200 text-[11px] sm:text-[12px] md:text-[13px]">
              <thead className="bg-gray-100">
                <tr>
                  {["Tracking ID", "Type", "Location", "Status", "Date", "Actions"].map(
                    (head) => (
                      <th
                        key={head}
                        className="px-4 py-2 text-left font-medium text-gray-700 whitespace-nowrap"
                      >
                        {head}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-300">
                {complaints.map((complaint, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-2">{complaint.id}</td>
                    <td className="px-4 py-2">{complaint.type}</td>
                    <td className="px-4 py-2 max-w-[200px]">
                      <div
                        className={`${
                          expandedRows[idx]
                            ? "whitespace-normal break-words"
                            : "truncate whitespace-nowrap"
                        }`}
                      >
                        {complaint.location}
                      </div>
                      {complaint.location.length > 40 && (
                        <button
                          className="text-blue-600 text-[10px] sm:text-[11px] hover:underline"
                          onClick={() => toggleExpand(idx)}
                        >
                          {expandedRows[idx] ? "View Less" : "View More"}
                        </button>
                      )}
                    </td>

                    {/* Status Badge */}
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded-full text-white text-[10px] sm:text-[11px] ${
                          complaint.status.toLowerCase() === "active"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                      >
                        {complaint.status}
                      </span>
                    </td>

                    <td className="px-4 py-2">{complaint.date}</td>

                    <td className="px-1 py-1 w-[20px] flex gap-6">
                      <Link
                        href={`/AdminDashboard/Complaints-Management/ComplaintEditPage/${complaint._id}`}
                      >
                        <button className="text-green-600 hover:text-green-800 text-sm">
                          <FaEdit />
                        </button>
                      </Link>

                      <Link
                        href={`/AdminDashboard/Complaints-Management/ComplaintDeletePage/${complaint._id}`}
                      >
                        <button className="text-red-600 hover:text-red-800 text-sm">
                          <FaTrash />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}

                {complaints.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-gray-500 text-sm">
                      No complaints found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <p className="mt-2 text-gray-500 text-sm sm:text-base px-2">
              Swipe horizontally on small screens to see all columns.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
