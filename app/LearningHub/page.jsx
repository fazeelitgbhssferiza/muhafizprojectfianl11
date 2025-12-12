"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Video,
  ShieldCheck,
  Award,
  UserCheck,
  Unlock,
  Globe,
} from "lucide-react";

export default function LearningHubPage() {
  const features = [
    {
      title: "E-Books Library",
      count: "100+",
      description: "Access educational books and publications on child protection",
      icon: BookOpen,
      iconBg: "bg-blue-500",
      link: "/LearningHub/EbookLibrary",
    },
    {
      title: "Video Lectures",
      count: "50+",
      description: "Watch training sessions and educational content",
      icon: Video,
      iconBg: "bg-green-500",
      link: "/LearningHub/VideoLectures",
    },
    {
      title: "Good Touch Bad Touch",
      count: "Training",
      description: "Essential child safety education materials",
      icon: ShieldCheck,
      iconBg: "bg-red-500",
      link: "/LearningHub/GoodTouchBadTouch",
    },
    {
      title: "Certification Programs",
      count: "Coming Soon",
      description: "Professional development courses for educators",
      icon: Award,
      iconBg: "bg-purple-500",
      link: "/eLearning",
    },
    {
      title: "Expert Content",
      count: "",
      description: "Created by professionals in child protection and education",
      icon: UserCheck,
      iconBg: "bg-gradient-to-r from-teal-400 via-blue-400 to-indigo-500",
    },
    {
      title: "Free Access",
      count: "",
      description: "All resources are freely available to the public",
      icon: Unlock,
      iconBg: "bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400",
    },
    {
      title: "Multilingual",
      count: "",
      description: "Content available in English, Urdu, and Pashto",
      icon: Globe,
      iconBg: "bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400",
    },
  ];

  const firstRow = features.slice(0, 4);
  const secondRow = features.slice(4);

  const renderCard = (feature, hoverable = false) => {
    const cardContent = (
      <>
        <div
          className={`p-4 rounded-full mb-4 w-16 h-16 flex items-center justify-center ${feature.iconBg}`}
        >
          <feature.icon className="w-8 h-8 text-white" />
        </div>
        {feature.count && (
          <div className="text-blue-700 text-xl sm:text-2xl md:text-3xl font-bold mb-2">{feature.count}</div>
        )}
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900">{feature.title}</h3>
        <p className="text-gray-600 text-sm sm:text-base">{feature.description}</p>
      </>
    );

    if (hoverable) {
      return feature.link ? (
        <Link
          href={feature.link}
          className="flex flex-col items-center text-center bg-white p-5 sm:p-6 rounded-2xl shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-sky-50"
        >
          {cardContent}
        </Link>
      ) : (
        <div className="flex flex-col items-center text-center p-5 sm:p-6 rounded-2xl shadow-md bg-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
          {cardContent}
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center text-center p-5 sm:p-6 rounded-2xl shadow-md bg-white">
        {cardContent}
      </div>
    );
  };

  return (
    <div className="font-sans min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-blue-700 py-12 sm:py-16 flex flex-col items-center text-center text-white px-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <GraduationCap className="w-16 h-16" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Learn & Stay Aware</h1>
        </div>
        <p className="text-sm sm:text-base md:text-lg max-w-3xl">
          Comprehensive educational resources for child protection and welfare
        </p>
      </section>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* First Row: Hoverable */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            {firstRow.map((feature, idx) => (
              <React.Fragment key={idx}>{renderCard(feature, true)}</React.Fragment>
            ))}
          </div>

          {/* Second Row: Static */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {secondRow.map((feature, idx) => (
              <React.Fragment key={idx}>{renderCard(feature, false)}</React.Fragment>
            ))}
          </div>

          {/* CTA Section */}
          <section className="bg-blue-700 rounded-2xl text-center p-10 sm:p-12 flex flex-col items-center justify-center space-y-6 text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Start Learning Today</h2>
            <p className="text-md sm:text-lg md:text-xl max-w-2xl">
              Access our comprehensive library of educational resources
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link
                href="/LearningHub/EbookLibrary"
                className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition flex items-center gap-2 justify-center"
              >
                <BookOpen className="w-5 h-5" />
                Browse E-Books
              </Link>
              <Link
                href="/LearningHub/VideoLectures"
                className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition flex items-center gap-2 justify-center"
              >
                <Video className="w-5 h-5" />
                Watch Videos
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
