"use client";

import { FaShieldAlt, FaHandsHelping, FaEye, FaPhoneAlt, FaUserSecret } from "react-icons/fa";

export default function SafetyTips() {
  const tips = [
    {
      icon: FaShieldAlt,
      title: "Stay Safe Online",
      description: "Protect personal info; avoid sharing passwords.",
      bg: "bg-blue-500",
    },
    {
      icon: FaHandsHelping,
      title: "Ask for Help",
      description: "Reach out to trusted adults if unsafe.",
      bg: "bg-green-500",
    },
    {
      icon: FaEye,
      title: "Be Observant",
      description: "Watch your surroundings; report suspicious activity.",
      bg: "bg-yellow-500",
    },
    {
      icon: FaPhoneAlt,
      title: "Emergency Contacts",
      description: "Keep emergency numbers handy.",
      bg: "bg-red-500",
    },
    {
      icon: FaUserSecret,
      title: "Protect Privacy",
      description: "Be careful what you share online or in public.",
      bg: "bg-purple-500",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50 tm-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-800">Safety Tips</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
          Learn essential tips to stay safe and protect yourself and others.
        </p>

        {/* All cards in one row */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {tips.map((tip, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center p-4 sm:p-5 w-32 sm:w-36 md:w-40 lg:w-44 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className={`${tip.bg} w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-2 sm:mb-3`}>
                <tip.icon className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold mb-1">{tip.title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
