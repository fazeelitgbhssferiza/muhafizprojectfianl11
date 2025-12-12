"use client";

import { FaHospital, FaSchool, FaUserShield, FaPhoneAlt } from "react-icons/fa";
import Link from "next/link";

export default function FindServices() {
  const services = [
    {
      icon: FaHospital,
      title: "Health Services",
      description: "Locate hospitals, clinics, and medical centers nearby.",
      link: "/services/health",
      bg: "bg-blue-500",
    },
    {
      icon: FaSchool,
      title: "Education Centers",
      description: "Find schools, learning hubs, and educational programs.",
      link: "/services/education",
      bg: "bg-green-500",
    },
    {
      icon: FaUserShield,
      title: "Protection Services",
      description: "Locate child protection and social welfare centers.",
      link: "/services/protection",
      bg: "bg-yellow-500",
    },
    {
      icon: FaPhoneAlt,
      title: "Helpline Services",
      description: "Access emergency helplines and community support.",
      link: "/services/helpline",
      bg: "bg-red-500",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-800">
          Find Services Near You
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-8">
          Discover essential services and support available in your community. Click on any category to learn more.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <Link
              key={idx}
              href={service.link}
              className="flex flex-col items-center p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white cursor-pointer"
            >
              <div className={`${service.bg} w-16 h-16 flex items-center justify-center rounded-full mb-4`}>
                <service.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800 text-center">{service.title}</h3>
              <p className="text-gray-600 text-sm text-center">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
