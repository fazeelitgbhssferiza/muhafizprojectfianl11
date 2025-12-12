"use client";

import { useEffect, useState } from "react";
import { FaBell, FaUsers, FaEdit, FaTrash } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";
import dayjs from "dayjs";
import Link from "next/link";

export default function EmergencyAlertsPage() {
  const [stats, setStats] = useState([
    {
      title: "Emergency Alerts",
      value: 0,
      sub: "Live count",
      color: "red",
      icon: "emergency",
    },
    {
      title: "Cases Resolved",
      value: 30,
      sub: "66% success rate",
      color: "green",
      icon: "resolved",
    },
  ]);

  const [alerts, setAlerts] = useState([]);
  const [username, setUsername] = useState("Admin");
  const [loading, setLoading] = useState(true);
  const [expandedRows, setExpandedRows] = useState({});
  const [error, setError] = useState("");

  const [mapOpen, setMapOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const toggleExpand = (id) =>
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));

  const colorMap = {
    red: { bg: "bg-red-600", icon: "text-red-600" },
    blue: { bg: "bg-blue-600", icon: "text-blue-600" },
    green: { bg: "bg-green-600", icon: "text-green-600" },
    purple: { bg: "bg-purple-600", icon: "text-purple-600" },
    yellow: { bg: "bg-yellow-500", icon: "text-yellow-500" },
  };

  const iconMap = {
    emergency: FaBell,
    resolved: FaUsers,
  };

  // Fetch admin
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const adminId = localStorage.getItem("adminid");
        if (!adminId) return;
        const res = await apiRequest(`/admins/${adminId}`, {
          method: "GET",
          includeAuth: true,
        });

        const admin = res.data;
        if (admin?.username) setUsername(admin.username);
      } catch (err) {
        console.error("Admin fetch error:", err);
      }
    };
    fetchAdmin();
  }, []);

  // Fetch alerts
  useEffect(() => {
    const fetchAlerts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await apiRequest("/emergencies", {
          method: "GET",
          includeAuth: true,
        });

        const data = res.data || [];
        setAlerts(data);

        setStats((prev) =>
          prev.map((stat) =>
            stat.title === "Emergency Alerts"
              ? {
                  ...stat,
                  value: data.length,
                  sub: `${data.length} total alerts`,
                }
              : stat
          )
        );
      } catch {
        setError("Failed to load alerts.");
      }
      setLoading(false);
    };
    fetchAlerts();
  }, []);

  const openMap = (locationString) => {
    if (!locationString) return;
    const [lat, lng] = locationString.split(",").map((v) => v.trim());
    setSelectedLocation({ lat, lng });
    setMapOpen(true);
  };

  const closeMap = () => {
    setMapOpen(false);
    setSelectedLocation(null);
  };

  const getBadgeColor = (value, type) => {
    if (type === "priority") return value === "Top" ? "bg-green-600" : "bg-red-600";
    if (type === "status") return value.toLowerCase() === "active" ? "bg-green-600" : "bg-red-600";
    return "bg-red-600";
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50 text-[11px] sm:text-[12px] md:text-[13px] p-2 sm:p-3 md:p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
            Emergency Alerts
          </h1>
          <p className="text-gray-600 text-[11px] sm:text-[12px]">
            Overview of system emergency alerts
          </p>
        </div>
        <p className="mt-2 md:mt-0 text-[12px] sm:text-[14px] font-semibold text-blue-700">
          Welcome, {username}
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6 max-w-[1900px]">
        {stats.map((stat, idx) => {
          const colors = colorMap[stat.color];
          const Icon = iconMap[stat.icon];

          return (
            <div
              key={idx}
              className={`flex flex-col sm:flex-row items-center gap-2 p-4 rounded-xl shadow-md ${colors.bg} text-white cursor-pointer hover:scale-105 transition`}
            >
              <div className="p-3 rounded-full bg-white">
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.icon}`} />
              </div>
              <div className="text-center sm:text-left leading-tight">
                <h3 className="font-semibold text-[12px] sm:text-[13px]">
                  {stat.title}
                </h3>
                <p className="text-[16px] sm:text-[18px] font-bold">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-[12px]">{stat.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ALERTS TABLE */}
      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-600">{error}</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-lg max-w-[1200px] mb-10">
          <table className="min-w-[850px] w-full divide-y divide-gray-700 text-[10px] sm:text-[11px] md:text-[12px]">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-1 py-1">User</th>
                <th className="px-0 py-1">Emergency Type</th>
                <th className="px-0 py-1">Location</th>
                <th className="px-0 py-1">Full Address</th>
                <th className="px-0 py-1">Date</th>
                <th className="px-0 py-1">Time</th>
                <th className="px-0 py-1">Priority</th>
                <th className="px-0 py-1">Status</th>
                <th className="px-0 py-1">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {alerts.map((alert, idx) => (
                <tr key={idx}>
                  <td className="px-1 py-1">{alert.user}</td>
                  <td className="px-0 py-1">{alert.emergencyType}</td>

                  <td className="px-0 py-1">
                    <button
                      onClick={() => openMap(alert.location)}
                      className="text-blue-600 underline"
                    >
                      View Map
                    </button>
                  </td>

                  <td className="px-1 py-1 w-[100px]">
                    <div
                      className={`${
                        expandedRows[idx] ? "" : "line-clamp-1 break-words"
                      }`}
                    >
                      {alert.fullAddress}
                    </div>

                    {alert.fullAddress?.length > 50 && (
                      <button
                        className="text-blue-600 text-[10px] hover:underline"
                        onClick={() => toggleExpand(idx)}
                      >
                        {expandedRows[idx] ? "View Less" : "View More"}
                      </button>
                    )}
                  </td>

                  <td className="px-0 py-1">
                    {alert.currentDate
                      ? dayjs(alert.currentDate).format("DD/MM/YYYY")
                      : ""}
                  </td>

                  <td className="px-0 py-1">{alert.currentTime}</td>

                  {/* PRIORITY BADGE */}
                  <td className="px-0 py-1">
                    <span
                      className={`px-2 py-1 rounded-full text-white text-[10px] ${getBadgeColor(
                        alert.priority,
                        "priority"
                      )}`}
                    >
                      {alert.priority}
                    </span>
                  </td>

                  {/* STATUS BADGE (active = green) */}
                  <td className="px-0 py-1">
                    <span
                      className={`px-2 py-1 rounded-full text-white text-[10px] ${getBadgeColor(
                        alert.status,
                        "status"
                      )}`}
                    >
                      {alert.status}
                    </span>
                  </td>

                  <td className="px-1 py-1 flex gap-6">
                    <Link
                      href={`/AdminDashboard/Emergency-Alerts/AlertEditPage/${alert._id}`}
                    >
                      <button className="text-green-600 hover:text-green-800 text-sm">
                        <FaEdit />
                      </button>
                    </Link>

                    <Link
                      href={`/AdminDashboard/Emergency-Alerts/AlertDeletePage/${alert._id}`}
                    >
                      <button className="text-red-600 hover:text-red-800 text-sm">
                        <FaTrash />
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* GOOGLE MAP MODAL */}
      {mapOpen && selectedLocation && (
        <div className="fixed inset-0 z-[9999] bg-black bg-opacity-70 flex justify-center items-center p-4">
          <div className="relative w-full max-w-3xl h-[80vh] bg-white rounded-lg overflow-hidden shadow-lg flex flex-col">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0, flex: 1 }}
              loading="lazy"
              allowFullScreen
              src={`https://www.google.com/maps?q=${selectedLocation.lat},${selectedLocation.lng}&hl=es;z=14&output=embed`}
            ></iframe>

            <button
              onClick={closeMap}
              className="mt-2 bg-red-600 text-white px-4 py-2 rounded-lg mx-auto mb-2 hover:bg-red-700 w-[120px]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
