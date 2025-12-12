"use client";

import { FaUserFriends, FaHandsHelping, FaHeadphones, FaHeartbeat } from "react-icons/fa";
import Link from "next/link";

export default function MentalWellbeingSupport() {
  const supports = [
    {
      icon: FaUserFriends,
      title: "Counseling Services",
      description: "Access professional counseling for children, adolescents, and caregivers.",
      link: "/mental/counseling",
      bg: "bg-blue-500",
    },
    {
      icon: FaHandsHelping,
      title: "Community Support Groups",
      description: "Join local groups to share experiences, guidance, and emotional support.",
      link: "/mental/community",
      bg: "bg-green-500",
    },
    {
      icon: FaHeadphones,
      title: "Helpline Assistance",
      description: "Call or chat with trained professionals for immediate mental health support.",
      link: "/mental/helpline",
      bg: "bg-yellow-500",
    },
    {
      icon: FaHeartbeat,
      title: "Health & Wellness Programs",
      description: "Participate in workshops and programs to promote mental and emotional well-being.",
      link: "/mental/wellness",
      bg: "bg-red-500",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-800">
          Mental Wellbeing Support
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-8">
          Access a variety of mental health and emotional support services to help children, families, and communities thrive.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {supports.map((support, idx) => (
            <Link
              key={idx}
              href={support.link}
              className="flex flex-col items-center p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white cursor-pointer"
            >
              <div className={`${support.bg} w-16 h-16 flex items-center justify-center rounded-full mb-4`}>
                <support.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800 text-center">{support.title}</h3>
              <p className="text-gray-600 text-sm text-center">{support.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
