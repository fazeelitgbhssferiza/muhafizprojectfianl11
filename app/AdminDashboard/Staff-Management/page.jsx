"use client";

import { FaUserTie, FaPhone, FaTrash, FaEdit } from "react-icons/fa";

export default function StaffManagement() {
  const staff = [
    {
      name: "Ali Raza",
      designation: "Child Protection Officer",
      department: "Safety & Welfare",
      contact: "0300-1234567",
    },
    {
      name: "Sara Ahmed",
      designation: "Social Worker",
      department: "Support Services",
      contact: "0301-9876543",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Staff Management
        </h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base hover:bg-blue-700 transition flex items-center gap-2">
          <FaUserTie /> Add Staff
        </button>
      </div>

      {/* DESKTOP TABLE */}
      <div className="overflow-x-auto shadow-md rounded-lg hidden md:block bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700 text-sm">
              <th className="p-3">Name</th>
              <th className="p-3">Designation</th>
              <th className="p-3">Department</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((person, index) => (
              <tr
                key={index}
                className="border-b text-sm hover:bg-gray-50 transition"
              >
                <td className="p-3">{person.name}</td>
                <td className="p-3">{person.designation}</td>
                <td className="p-3">{person.department}</td>
                <td className="p-3">{person.contact}</td>
                <td className="p-3 flex gap-4">
                  <FaEdit className="text-blue-600 cursor-pointer" title="Edit" />
                  <FaTrash className="text-red-600 cursor-pointer" title="Delete" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden flex flex-col gap-4 mt-4">
        {staff.map((person, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg shadow-sm bg-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <FaUserTie className="text-blue-600 text-xl" />
              <h2 className="text-lg font-semibold">{person.name}</h2>
            </div>

            <p className="text-sm">
              <strong>Designation:</strong> {person.designation}
            </p>
            <p className="text-sm mt-1">
              <strong>Department:</strong> {person.department}
            </p>
            <p className="text-sm mt-1 flex items-center gap-2">
              <strong>Contact:</strong> <FaPhone className="text-green-600" />{" "}
              {person.contact}
            </p>

            <div className="flex gap-6 mt-4 text-lg">
              <FaEdit className="text-blue-600 cursor-pointer" title="Edit" />
              <FaTrash className="text-red-600 cursor-pointer" title="Delete" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
