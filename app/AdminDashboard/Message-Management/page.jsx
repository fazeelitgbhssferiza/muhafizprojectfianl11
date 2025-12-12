"use client";

import { FaEnvelopeOpen, FaTrash, FaEye } from "react-icons/fa";

export default function LiveChatManagement() {
  const messages = [
    {
      name: "John Doe",
      email: "john@example.com",
      subject: "Inquiry about child safety",
      status: "Unread",
      date: "2025-01-12",
    },
    {
      name: "Ayesha Khan",
      email: "ayesha@example.com",
      subject: "Need support",
      status: "Read",
      date: "2025-01-10",
    },
  ];

  return (
    <div className="p-4 w-full">
      {/* Heading */}
      <h1 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">
        Live Chats
      </h1>

      {/* DESKTOP TABLE */}
      <div className="overflow-x-auto shadow-md rounded-lg hidden md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700 text-sm">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {messages.map((msg, index) => (
              <tr
                key={index}
                className="border-b text-sm hover:bg-gray-50 transition"
              >
                <td className="p-3">{msg.name}</td>
                <td className="p-3">{msg.email}</td>
                <td className="p-3">{msg.subject}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-white text-xs rounded ${
                      msg.status === "Unread" ? "bg-red-500" : "bg-green-600"
                    }`}
                  >
                    {msg.status}
                  </span>
                </td>
                <td className="p-3">{msg.date}</td>
                <td className="p-3">
                  <div className="flex gap-4">
                    <FaEye className="text-blue-600 cursor-pointer" />
                    <FaEnvelopeOpen className="text-green-600 cursor-pointer" />
                    <FaTrash className="text-red-600 cursor-pointer" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden flex flex-col gap-4 mt-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg shadow-sm bg-white"
          >
            <p className="text-sm">
              <strong>Name:</strong> {msg.name}
            </p>
            <p className="text-sm">
              <strong>Email:</strong> {msg.email}
            </p>
            <p className="text-sm">
              <strong>Subject:</strong> {msg.subject}
            </p>

            <p className="text-sm mt-1">
              <strong>Status:</strong>
              <span
                className={`ml-2 px-2 py-1 text-white text-xs rounded ${
                  msg.status === "Unread" ? "bg-red-500" : "bg-green-600"
                }`}
              >
                {msg.status}
              </span>
            </p>

            <p className="text-sm mt-1">
              <strong>Date:</strong> {msg.date}
            </p>

            <div className="flex gap-8 mt-4 text-lg">
              <FaEye className="text-blue-600 cursor-pointer" />
              <FaEnvelopeOpen className="text-green-600 cursor-pointer" />
              <FaTrash className="text-red-600 cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
