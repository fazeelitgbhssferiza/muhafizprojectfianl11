"use client";

import { FaPhoneAlt, FaEnvelope, FaHandsHelping, FaMapMarkerAlt } from "react-icons/fa";
import Link from "next/link";

export default function ConnectSupport() {
  const supportOptions = [
    {
      icon: FaPhoneAlt,
      title: "Call Us",
      description: "Reach out to our 24/7 support hotline.",
      link: "tel:1021",
      bg: "bg-blue-500",
    },
    {
      icon: FaEnvelope,
      title: "Email Support",
      description: "Send us an email for any inquiries or concerns.",
      link: "mailto:support@example.com",
      bg: "bg-green-500",
    },
    {
      icon: FaHandsHelping,
      title: "Volunteer",
      description: "Join our volunteer program and make a difference.",
      link: "/volunteer",
      bg: "bg-yellow-500",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Find Our Center",
      description: "Locate the nearest service center to you.",
      link: "/locations",
      bg: "bg-pink-500",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-800">
          Connect & Support
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-8">
          Get in touch with us, volunteer, or locate our centers. Your support helps us create
          safer communities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportOptions.map((option, idx) => (
            <Link
              key={idx}
              href={option.link}
              className="flex flex-col items-center p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white cursor-pointer"
            >
              <div className={`${option.bg} w-16 h-16 flex items-center justify-center rounded-full mb-4`}>
                <option.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800 text-center">{option.title}</h3>
              <p className="text-gray-600 text-sm text-center">{option.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
