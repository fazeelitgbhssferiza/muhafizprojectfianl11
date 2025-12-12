"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaClipboardList } from "react-icons/fa";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";

export default function BookingServicePage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRows, setExpandedRows] = useState({});

  const toggleExpand = (key) => {
    setExpandedRows((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await apiRequest("/bookings", { method: "GET", includeAuth: true });

        let data = [];
        if (Array.isArray(res)) data = res;
        else if (Array.isArray(res?.data)) data = res.data;
        else if (Array.isArray(res?.bookings)) data = res.bookings;

        setBookings(data);
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, value) => {
    try {
      await apiRequest(`/bookings/updateStatus/${id}`, {
        method: "PUT",
        data: { status: value },
        includeAuth: true,
      });

      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: value } : b))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Summary counts
  const selectedCount = bookings.filter(b => b.status === "selected").length;
  const pendingCount = bookings.filter(b => b.status !== "selected").length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-3 sm:p-4 md:p-6">
      {/* HEADER */}
      <header className="bg-white shadow-md p-2 flex justify-start items-center mb-4">
        <h1 className="text-lg sm:text-xl font-bold text-blue-700">
          Booking Service Management
        </h1>
      </header>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-3 p-4 bg-green-600 text-white rounded-lg shadow-md">
          <FaClipboardList className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Selected</h2>
            <p className="text-2xl sm:text-3xl font-bold">{selectedCount}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-red-600 text-white rounded-lg shadow-md">
          <FaClipboardList className="text-3xl" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold">Pending</h2>
            <p className="text-2xl sm:text-3xl font-bold">{pendingCount}</p>
          </div>
        </div>
      </div>

      {/* MAIN TABLE */}
      <main className="flex-1">
        {loading ? (
          <p className="text-gray-600 text-[10px] sm:text-xs">Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p className="text-gray-600 text-[10px] sm:text-xs">No bookings available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[800px] sm:min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg text-[10px] sm:text-xs text-left">
              <thead className="bg-gray-100">
                <tr>
                  {["Name", "Father Name", "CNIC", "Phone", "Qualification", "Service", "Status", "Actions"].map((head) => (
                    <th
                      key={head}
                      className="px-2 py-1 font-medium text-gray-700 whitespace-nowrap text-[10px] sm:text-xs"
                      style={{ minWidth: "70px" }}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {bookings.map((item, idx) => (
                  <tr key={item._id} className="hover:bg-gray-50 transition">

                    {/* NAME */}
                    <td className="px-2 py-1 max-w-[120px] sm:max-w-[180px] truncate text-[10px] sm:text-xs">
                      <div
                        className={`${expandedRows[`name-${idx}`] ? "whitespace-normal break-words" : "truncate"} text-gray-700`}
                      >
                        {item.name}
                      </div>
                      {item.name.length > 20 && (
                        <button
                          className="text-blue-600 text-[9px] sm:text-[10px] hover:underline"
                          onClick={() => toggleExpand(`name-${idx}`)}
                        >
                          {expandedRows[`name-${idx}`] ? "Less" : "More"}
                        </button>
                      )}
                    </td>

                    {/* FATHER NAME */}
                    <td className="px-2 py-1 text-gray-700 text-[10px] sm:text-xs">{item.fname}</td>

                    {/* CNIC */}
                    <td className="px-2 py-1 text-gray-700 text-[10px] sm:text-xs">{item.cnic}</td>

                    {/* PHONE */}
                    <td className="px-2 py-1 text-gray-700 text-[10px] sm:text-xs">{item.phone}</td>

                    {/* QUALIFICATION */}
                    <td className="px-2 py-1 text-gray-700 text-[10px] sm:text-xs">{item.qualification}</td>

                    {/* SERVICE */}
                    <td className="px-2 py-1 text-gray-700 text-[10px] sm:text-xs">{item.service}</td>

                    {/* STATUS field text */}
                    <td className="px-2 py-1">
                      <div
                        onClick={() =>
                          handleStatusChange(
                            item._id,
                            item.status === "selected" ? "pending" : "selected"
                          )
                        }
                        className={`text-white text-[10px] sm:text-xs font-semibold px-3 py-1 rounded text-center cursor-pointer
                          ${item.status === "selected" ? "bg-green-600" : "bg-red-600"}`}
                      >
                        {item.status === "selected" ? "Selected" : "Pending"}
                      </div>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-1 py-1 flex gap-6 text-[10px] sm:text-xs">
                      <Link href={`/AdminDashboard/ServiceBooiking-Management/BookingEditPage/${item._id}`}>
                        <button className="text-green-600 hover:text-green-800" title="Edit">
                          <FaEdit />
                        </button>
                      </Link>
                      <Link href={`/AdminDashboard/ServiceBooiking-Management/BookingDeletePage/${item._id}`}>
                        <button className="text-red-600 hover:text-red-800" title="Delete">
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

        <p className="mt-2 text-gray-500 text-[9px] sm:text-[10px]">
          Swipe horizontally on small screens to see all columns.
        </p>
      </main>
    </div>
  );
}
