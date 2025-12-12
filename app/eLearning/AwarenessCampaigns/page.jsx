"use client";

import { Megaphone, HeartHandshake, Users, Globe, ShieldCheck } from "lucide-react";

export default function AwarenessCampaigns() {
  const campaigns = [
    {
      title: "Child Safety Awareness",
      description:
        "Educating parents, teachers, and communities on protecting children from abuse and exploitation.",
      icon: <ShieldCheck className="w-10 h-10 text-white" />,
      bg: "bg-blue-500",
    },
    {
      title: "Community Outreach",
      description:
        "Building safer environments through workshops, discussions, and awareness drives in schools.",
      icon: <Users className="w-10 h-10 text-white" />,
      bg: "bg-green-500",
    },
    {
      title: "Women Empowerment",
      description:
        "Promoting equality and empowering women to take leadership roles in child protection programs.",
      icon: <HeartHandshake className="w-10 h-10 text-white" />,
      bg: "bg-pink-500",
    },
    {
      title: "Global Child Rights",
      description:
        "Spreading awareness about the UN Convention on the Rights of the Child and global protection standards.",
      icon: <Globe className="w-10 h-10 text-white" />,
      bg: "bg-purple-500",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <div className="flex justify-center mb-4">
          <Megaphone className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Awareness Campaigns</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore campaigns promoting child protection, empowerment, and community education.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {campaigns.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 hover:-translate-y-2 transition-transform duration-300 border border-gray-100 hover:shadow-2xl"
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${item.bg}`}>
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Start Learning Today</h2>
        <p className="text-gray-600 mb-6">
          Access our comprehensive library of educational resources
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition">
            Browse E-Books
          </button>
          <button className="bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition">
            Watch Videos
          </button>
        </div>
      </div>
    </section>
  );
}
