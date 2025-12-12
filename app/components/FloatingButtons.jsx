"use client";

import { FaWhatsapp, FaCommentDots } from "react-icons/fa";

export default function FloatingButtons() {
  // WhatsApp number and pre-filled message
  const phoneNumber = "923001234567";
  const message = "Hello! I have a question.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed right-4 bottom-4 flex flex-col gap-4 z-50">
      {/* Live Chat Button */}
      <a
        href="#livechat"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg transition transform hover:scale-110"
        title="Live Chat"
      >
        <FaCommentDots className="w-8 h-8 text-white" />
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg transition transform hover:scale-110"
        title="WhatsApp"
      >
        <FaWhatsapp className="w-10 h-10 text-white" />
      </a>
    </div>
  );
}
