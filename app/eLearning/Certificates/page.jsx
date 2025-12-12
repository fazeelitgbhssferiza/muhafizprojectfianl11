"use client";

import React from "react";
import { Award, ShieldCheck, HeartHandshake, Brain, Users, BookOpen, FileCheck } from "lucide-react";
import Link from "next/link";

export default function Certificates() {
  const programs = [
    {
      title: "Child Protection Fundamentals",
      description:
        "Gain essential knowledge of child rights, laws, and safety frameworks that ensure the protection and welfare of children.",
      icon: ShieldCheck,
      color: "from-blue-400 to-indigo-500",
    },
    {
      title: "Good Touch Bad Touch Training",
      description:
        "Learn to educate children about personal safety through awareness sessions and interactive learning methods.",
      icon: HeartHandshake,
      color: "from-green-400 to-emerald-600",
    },
    {
      title: "Women Empowerment & Rights",
      description:
        "Understand gender equality, women’s rights, and empowerment through training that builds strong advocacy skills.",
      icon: Users,
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Child Psychology & Development",
      description:
        "Explore child behavior, emotional development, and psychological well-being to better support young minds.",
      icon: Brain,
      color: "from-purple-500 to-violet-600",
    },
  ];

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* 🌟 Hero Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-indigo-500 py-12 sm:py-16 text-center px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center">
          <Award className="w-12 h-12 sm:w-16 sm:h-16 text-white mb-3" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Certificates
          </h1>
          <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-3">
            Earn accredited certificates upon completing professional training programs in child protection and empowerment.
          </p>
        </div>
      </section>

      {/* 🎓 Certification Programs */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          Certification Programs
        </h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto mb-8 text-sm sm:text-base">
          Explore our specialized programs designed to enhance your understanding and advocacy in the areas of child welfare, safety, and psychological development.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {programs.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center gap-3"
            >
              <div
                className={`bg-gradient-to-br ${item.color} w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md`}
              >
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
              <button className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2 transition">
                <FileCheck className="w-4 h-4" />
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 🚀 Call To Action */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-green-700 to-green-600 text-center px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
          Start Your Certified Learning Journey
        </h2>
        <p className="text-white max-w-xl mx-auto mb-6 text-sm sm:text-base">
          Build expertise and earn certificates that empower your professional growth in the field of child protection and welfare.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/LearningHub/EbookLibrary"
            className="px-6 py-3 bg-white text-green-800 rounded-lg font-semibold hover:bg-green-700 hover:text-white transition flex items-center gap-2 justify-center"
          >
            <BookOpen className="w-5 h-5" />
            Browse E-Books
          </Link>
          <Link
            href="/LearningHub/VideoLectures"
            className="px-6 py-3 bg-white text-green-800 rounded-lg font-semibold hover:bg-green-700 hover:text-white transition flex items-center gap-2 justify-center"
          >
            <Award className="w-5 h-5" />
            Watch Videos
          </Link>
        </div>
      </section>
    </div>
  );
}

