"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  HeartHandshake,
  BookOpen,
  Globe,
  UserCheck,
  AlertCircle,
  Phone,
} from "lucide-react";

export default function GoodTouchBadTouchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Sessions");

  const categories = [
    "All Sessions",
    "Child Rights",
    "Child Protection",
    "Education",
    "Women Empowerment",
    "Parenting",
    "Legal",
    "Health",
    "Training",
  ];

  const sessionsData = [
    { title: "Understanding Good vs Bad Touch", category: "Child Protection" },
    { title: "Your Body, Your Rights", category: "Child Rights" },
    { title: "Safe Spaces for Children", category: "Education" },
    { title: "Empowering Girls – Awareness", category: "Women Empowerment" },
    { title: "Parenting with Boundaries", category: "Parenting" },
    { title: "Legal Framework for Child Safety", category: "Legal" },
    { title: "Health & Hygiene for Safety", category: "Health" },
    { title: "Training Facilitators – Module 1", category: "Training" },
  ];

  const filtered = sessionsData.filter((s) => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All Sessions" || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 font-sans">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
          <ShieldCheck className="w-6 h-6 text-sky-700" />
          Good Touch / Bad Touch Training
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Watch educational videos and training sessions on child welfare
        </p>
      </div>

      {/* Search & Category */}
      <div className="sticky top-0 bg-white z-10 py-4 mb-6 rounded-xl shadow-md px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 justify-center">
          <input
            type="text"
            placeholder="Search training sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border rounded-md w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold transition ${
                selectedCategory === cat
                  ? "bg-sky-700 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-sky-100"
              }`}
            >
              <BookOpen className="w-4 h-4 text-sky-500" />
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions Grid */}
      <p className="text-gray-700 mb-4">{filtered.length} sessions available</p>
      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {filtered.map((sess, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <h3 className="font-semibold text-lg mb-1">{sess.title}</h3>
              <p className="text-sm text-gray-500">{sess.category}</p>
              <Link
                href="#"
                className="mt-2 inline-block text-sky-700 font-semibold text-sm hover:underline"
              >
                Watch Module
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No sessions found matching your criteria</p>
      )}

      {/* Educational Content */}
      <div className="space-y-8">
        {/* Parents & Educators */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
            <UserCheck className="w-6 h-6 text-teal-500" />
            For Parents and Educators
          </h2>
          <p>
            Teaching children about good touch and bad touch is crucial for their safety.
            This helps them understand personal boundaries and empowers them to speak up
            if something doesn't feel right.
          </p>
        </div>

        {/* Types of Touch */}
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <HeartHandshake className="w-6 h-6 text-pink-500" />
            Understanding Different Types of Touch
          </h2>

          {/* Good Touch */}
          <div className="p-4 bg-green-50 rounded-xl">
            <h3 className="text-xl font-semibold mb-2 text-green-700">Good Touch (Safe Touch)</h3>
            <p>Good touches make you feel safe, comfortable, and loved. These are caring touches from people you know and trust:</p>
            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
              <li>Hugs from parents and family</li>
              <li>Holding hands while crossing the road</li>
              <li>Pat on the back for encouragement</li>
              <li>High-five or handshake</li>
              <li>Medical examination by a doctor (with parent present)</li>
              <li>Comforting touches when you're sad</li>
            </ul>
          </div>

          {/* Bad Touch */}
          <div className="p-4 bg-red-50 rounded-xl">
            <h3 className="text-xl font-semibold mb-2 text-red-700">Bad Touch (Unsafe Touch)</h3>
            <p>Bad touches make you feel uncomfortable, scared, or confused. Always tell a trusted adult about these:</p>
            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
              <li>Touching private parts</li>
              <li>Touching that makes you uncomfortable</li>
              <li>Touches that are kept secret</li>
              <li>Forced hugs or kisses</li>
              <li>Touching that hurts</li>
              <li>Any touch you don't like</li>
            </ul>
          </div>
        </div>

        {/* Safety Rules */}
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-yellow-500" />
            Important Safety Rules
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li><strong>Your Body Belongs to You:</strong> No one has the right to touch your body in a way that makes you uncomfortable.</li>
            <li><strong>Say NO:</strong> It's okay to say NO to any touch that makes you feel uncomfortable, even from adults.</li>
            <li><strong>Tell Someone You Trust:</strong> Always tell a parent, teacher, or trusted adult if someone touches you inappropriately.</li>
            <li><strong>No Secrets About Touch:</strong> If someone tells you to keep a touch secret, that's a warning sign. Tell an adult immediately.</li>
          </ul>
        </div>

        {/* Trusted Adults */}
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Phone className="w-6 h-6 text-sky-500" />
            Who Can You Talk To?
          </h2>
          <p>If someone touches you in a way that makes you uncomfortable, tell these trusted adults:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Parents or Guardians</li>
            <li>Teachers</li>
            <li>School Counselor</li>
            <li>Police Officers</li>
            <li>Childline (1098)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
