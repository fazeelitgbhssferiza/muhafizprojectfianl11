"use client";

import { FaRegSmile, FaHandsHelping, FaLightbulb, FaBookOpen, FaPhoneAlt } from "react-icons/fa";

export default function ParentalSupport() {
  const supports = [
    {
      icon: FaHandsHelping,
      title: "Guidance for Parents",
      description: "Practical advice to help parents create safe and nurturing environments.",
      bg: "bg-blue-500",
    },
    {
      icon: FaBookOpen,
      title: "Educational Resources",
      description: "Access guides, articles, and tools to support child learning and development.",
      bg: "bg-green-500",
    },
    {
      icon: FaLightbulb,
      title: "Awareness Programs",
      description: "Learn about child rights, protection, and ways to prevent harm.",
      bg: "bg-yellow-500",
    },
    {
      icon: FaPhoneAlt,
      title: "Helpline Support",
      description: "Immediate assistance from experts for any concerns or emergencies.",
      bg: "bg-red-500",
    },
    {
      icon: FaRegSmile,
      title: "Mental Wellbeing",
      description: "Guidance on supporting children’s emotional and psychological health.",
      bg: "bg-purple-500",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-800">Parental Support</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
          Resources and guidance for parents to protect, nurture, and support their children.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {supports.map((item, idx) => (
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
