"use client";

import React from "react";
import { Users, MessageCircle, HeartHandshake, BookOpen } from "lucide-react";
import Link from "next/link";

export default function CommunitySupport() {
  const communityFeatures = [
    {
      title: "Discussion Forums",
      description: "Engage with peers, ask questions, and share your experiences.",
      icon: MessageCircle,
      color: "from-indigo-400 to-blue-500",
      link: "/LearningHub/CommunitySupport/Forums",
    },
    {
      title: "Mentorship Programs",
      description: "Connect with experienced mentors for guidance and professional growth.",
      icon: HeartHandshake,
      color: "from-green-400 to-emerald-500",
      link: "/LearningHub/CommunitySupport/Mentorship",
    },
    {
      title: "Study Groups",
      description: "Join collaborative groups to study courses together and enhance learning.",
      icon: Users,
      color: "from-pink-400 to-rose-500",
      link: "/LearningHub/CommunitySupport/StudyGroups",
    },
    {
      title: "Resource Sharing",
      description: "Access and share learning materials, ebooks, and reference guides.",
      icon: BookOpen,
      color: "from-yellow-400 to-orange-500",
      link: "/LearningHub/CommunitySupport/Resources",
    },
  ];

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* 🌟 Hero Section */}
      <section className="bg-gradient-to-r from-green-700 to-green-600 py-12 sm:py-16 text-center px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center">
          <Users className="w-12 h-12 sm:w-16 sm:h-16 text-white mb-3" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Community Support
          </h1>
          <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-3">
            Connect, collaborate, and learn with fellow learners, mentors, and professionals in child protection.
          </p>
        </div>
      </section>

      {/* 👫 Community Features */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          How You Can Engage
        </h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto mb-8 text-sm sm:text-base">
          Our platform provides multiple ways to connect, collaborate, and gain insights from peers and mentors.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {communityFeatures.map((feature, idx) => (
            <Link
              key={idx}
              href={feature.link}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center gap-3"
            >
              <div
                className={`bg-gradient-to-br ${feature.color} w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 🚀 Call To Action */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-indigo-700 to-indigo-500 text-center px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
          Join Our Community Today
        </h2>
        <p className="text-white max-w-xl mx-auto mb-6 text-sm sm:text-base">
          Enhance your learning experience by collaborating with peers, sharing knowledge, and growing together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/LearningHub/EbookLibrary"
            className="px-6 py-3 bg-white text-indigo-700 rounded-lg font-semibold hover:bg-indigo-600 hover:text-white transition flex items-center gap-2 justify-center"
          >
            <BookOpen className="w-5 h-5" />
            Browse E-Books
          </Link>
          <Link
            href="/LearningHub/VideoLectures"
            className="px-6 py-3 bg-white text-indigo-700 rounded-lg font-semibold hover:bg-indigo-600 hover:text-white transition flex items-center gap-2 justify-center"
          >
            <Users className="w-5 h-5" />
            Join Discussions
          </Link>
        </div>
      </section>
    </div>
  );
}
