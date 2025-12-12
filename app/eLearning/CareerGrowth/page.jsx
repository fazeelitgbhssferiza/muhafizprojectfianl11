"use client";

import React from "react";
import { Briefcase, Target, Award, Users, TrendingUp, BookOpen } from "lucide-react";
import Link from "next/link";

export default function CareerGrowth() {
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* 🌟 Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-600 py-12 sm:py-16 text-center px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center">
          <Briefcase className="w-12 h-12 sm:w-16 sm:h-16 text-white mb-3" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Career Growth
          </h1>
          <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-3">
            Advance your professional journey with certified learning programs designed to
            empower educators, social workers, and child protection professionals.
          </p>
        </div>
      </section>

      {/* 💡 Overview Section */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          Why Focus on Career Growth?
        </h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto mb-8 text-sm sm:text-base">
          Continuous professional development helps individuals gain new skills, increase
          confidence, and create a meaningful impact in their communities. Through our
          certified programs, you’ll gain both technical expertise and leadership skills.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Target,
              title: "Skill Development",
              desc: "Gain practical knowledge through focused modules and interactive training.",
              color: "from-blue-400 to-indigo-500",
            },
            {
              icon: Award,
              title: "Certified Training",
              desc: "Earn certificates that add credibility to your professional profile.",
              color: "from-green-400 to-emerald-600",
            },
            {
              icon: TrendingUp,
              title: "Career Advancement",
              desc: "Enhance your qualifications and open doors to new opportunities.",
              color: "from-orange-400 to-pink-500",
            },
            {
              icon: Users,
              title: "Networking Opportunities",
              desc: "Connect with like-minded professionals and build valuable relationships.",
              color: "from-purple-400 to-violet-600",
            },
            {
              icon: BookOpen,
              title: "Access to Resources",
              desc: "Explore learning materials, guides, and tools designed to boost your growth.",
              color: "from-yellow-400 to-amber-600",
            },
            {
              icon: Briefcase,
              title: "Job Readiness",
              desc: "Get prepared for leadership and specialized child protection roles.",
              color: "from-teal-400 to-cyan-500",
            },
          ].map((item, idx) => (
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
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🚀 Call To Action */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-green-800 to-green-600 text-center px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
          Ready to Grow Your Career?
        </h2>
        <p className="text-white max-w-xl mx-auto mb-6 text-sm sm:text-base">
          Take the next step in your professional journey with our e-Learning programs.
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
            <TrendingUp className="w-5 h-5" />
            Watch Training Videos
          </Link>
        </div>
      </section>
    </div>
  );
}
