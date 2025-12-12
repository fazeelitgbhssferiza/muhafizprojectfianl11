"use client";

import { useState } from "react";
import { PhoneCall, Mail, MapPin, Clock } from "lucide-react";
import { apiRequest } from "../authservice/page"; // Adjust path

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    try {
      const response = await apiRequest("/api/helpline", "POST", formData);
      if (response.success) {
        setSuccess("Message sent successfully!");
        setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
      } else {
        setError(response.message || "Failed to send message");
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-blue-700 text-white py-10 sm:py-12 text-center px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Helpline</h1>
        <p className="mt-2 text-gray-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Get in touch with our team - we're here to help
        </p>
      </div>

      {/* Contact Info Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        <ContactCard
          icon={<PhoneCall className="w-6 h-6 text-white" />}
          title="Phone"
          lines={["Helpline: 1121"]}
          bg="bg-blue-500"
        />
        <ContactCard
          icon={<Mail className="w-6 h-6 text-white" />}
          title="Email"
          lines={["pm.swdfata@gmail.com"]}
          bg="bg-green-500"
        />
        <ContactCard
          icon={<MapPin className="w-6 h-6 text-white" />}
          title="Address"
          lines={["Directorate of Social Welfare, Special Education & Women Empowerment, Child Protection Merged Districts, Government of Khyber Pakhtunkhwa"]}
          bg="bg-purple-500"
        />
        <ContactCard
          icon={<Clock className="w-6 h-6 text-white" />}
          title="Office Hours"
          lines={["Mon-Fri: 9:00 AM - 5:00 PM"]}
          bg="bg-pink-500"
        />
      </div>

      {/* Contact Form & Map */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6">Send Us a Message</h2>

          {success && <p className="text-green-600 font-medium mb-4">{success}</p>}
          {error && <p className="text-red-600 font-medium mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1 text-sm sm:text-base">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-medium mb-1 text-sm sm:text-base">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1 text-sm sm:text-base">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-medium mb-1 text-sm sm:text-base">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Message subject"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-medium mb-1 text-sm sm:text-base">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                required
                rows={5}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition w-full sm:w-auto text-sm sm:text-base"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="rounded-2xl overflow-hidden shadow-md h-80 sm:h-96 md:h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.123456!2d71.540000!3d34.000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d919af18f4bc9f%3A0xabcdef1234567890!2sChild%20Protection%20Directorate%20Social%20Welfare%2C%20Peshawar!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

// Contact Card Component
function ContactCard({ icon, title, lines, bg }) {
  return (
    <div className={`flex flex-col gap-2 p-4 sm:p-6 rounded-xl shadow-md ${bg} text-white`}>
      <div className="mb-2">{icon}</div>
      <h3 className="font-semibold text-base sm:text-lg">{title}</h3>
      {lines.map((line, idx) => (
        <p key={idx} className="text-sm sm:text-base">{line}</p>
      ))}
    </div>
  );
}
