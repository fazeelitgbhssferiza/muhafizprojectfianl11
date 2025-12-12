"use client";

import { FaBook, FaUsers, FaGavel, FaHeartbeat, FaSchool } from "react-icons/fa";

export default function ChildRightsContent() {
  const rights = [
    {
      icon: FaBook,
      title: "Right to Education",
      description: "Every child has the right to free and quality education.",
      bg: "bg-blue-500",
    },
    {
      icon: FaUsers,
      title: "Right to Protection",
      description: "Children must be protected from abuse, neglect, and exploitation.",
      bg: "bg-green-500",
    },
    {
      icon: FaGavel,
      title: "Right to Equality",
      description: "All children are equal, regardless of gender, race, or background.",
      bg: "bg-yellow-500",
    },
    {
      icon: FaHeartbeat,
      title: "Right to Health",
      description: "Children have the right to proper healthcare and wellbeing.",
      bg: "bg-red-500",
    },
    {
      icon: FaSchool,
      title: "Right to Development",
      description: "Children should have opportunities to grow and reach their potential.",
      bg: "bg-purple-500",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50 tm-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-800">Child Rights Content</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
          Learn about fundamental rights every child is entitled to.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {rights.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center p-4 sm:p-5 w-32 sm:w-36 md:w-40 lg:w-44 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className={`${item.bg} w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-2 sm:mb-3`}>
                <item.icon className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold mb-1">{item.title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
