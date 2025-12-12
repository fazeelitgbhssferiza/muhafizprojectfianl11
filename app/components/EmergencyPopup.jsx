"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Calendar, AlertTriangle } from "lucide-react";
import { apiRequest } from "@/app/authservice/page";

export default function EmergencyPopup({ open, onClose }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [emergencyType, setEmergencyType] = useState("Other");
  const [location, setLocation] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [details, setDetails] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // Mount flag for hydration safety
  useEffect(() => setMounted(true), []);

  // Set current date/time
  useEffect(() => {
    if (!open) return;
    const now = new Date();
    setCurrentDate(now.toLocaleDateString());
    setCurrentTime(
      now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  }, [open]);

  // Get geolocation
  useEffect(() => {
    if (!open || !mounted) return;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          setLocation(`${latitude}, ${longitude}`);
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            );
            const data = await res.json();
            if (data?.display_name) setFullAddress(data.display_name);
          } catch {
            setLocation("Unable to fetch location");
          }
        },
        () => setLocation("Location unavailable")
      );
    } else {
      setLocation("Geolocation not supported");
    }
  }, [open, mounted]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const requestData = {
      emergencyType,
      location,
      fullAddress,
      currentDate,
      currentTime,
      details,
    };

    try {
      const response = await apiRequest("/emergencies/createAlert", {
        method: "POST",
        data: requestData,
        includeAuth: true, // ✅ send token
      });

      if (response?.success) {
        setMessageType("success");
        setMessage("Your alert is submitted successfully!");
      } else {
        setMessageType("error");
        setMessage("Failed to submit alert.");
      }
    } catch (error) {
      setMessageType("error");
      setMessage(error?.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        onClose();
        router.push("/");
      }, 1500);
    }
  };

  if (!mounted || !open) return null;

  return (
    <AnimatePresence>
       <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative z-[1000000] bg-white w-full max-w-md rounded-xl shadow-2xl max-h-[82vh] flex flex-col overflow-hidden"
        >
          {/* HEADER */}
          <div className="bg-red-700 text-white text-lg font-semibold px-6 py-4 rounded-t-xl flex items-center gap-2">
            <AlertTriangle className="w-6 h-6" /> Emergency Alert
          </div>

          {/* FORM */}
          <form onSubmit={handleSend} className="px-6 py-4 space-y-4 overflow-y-auto">
            <p className="text-red-600 font-semibold">
              For Life-Threatening Emergencies:
            </p>
            <p className="text-gray-700 text-sm">
              Call <span className="font-bold">1098</span> or{" "}
              <span className="font-bold">15</span> immediately!
            </p>

            {/* Emergency Type */}
            <div>
              <label className="font-medium">Emergency Type *</label>
              <select
                name="emergencyType"
                value={emergencyType}
                onChange={(e) => setEmergencyType(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 mt-1"
              >
                <option value="Child in Danger">Child in Danger</option>
                <option value="Abuse/Violence">Abuse/Violence</option>
                <option value="Medical Emergency">Medical Emergency</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="font-medium flex items-center gap-1">
                <MapPin className="w-4 h-4 text-red-600" /> Your Location
              </label>
              <input
                type="text"
                name="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 mt-1"
              />
            </div>
            <p className="text-xs text-gray-600 break-words">{fullAddress}</p>

            {/* Time + Date */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex items-center gap-1 border rounded-lg px-3 py-2 bg-gray-100 text-sm flex-1">
                <Calendar className="w-4 h-4 text-blue-600" /> {currentDate}
              </div>
              <div className="flex items-center gap-1 border rounded-lg px-3 py-2 bg-gray-100 text-sm flex-1">
                <Clock className="w-4 h-4 text-blue-600" /> {currentTime}
              </div>
            </div>

            {/* Details */}
            <div>
              <label className="font-medium">Additional Details</label>
              <textarea
                name="details"
                rows={3}
                placeholder="Describe the situation..."
                className="w-full border rounded-lg px-3 py-2 mt-1 resize-none"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>

            {/* Message */}
            {message && (
              <p
                className={`text-sm ${
                  messageType === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t bg-gray-50 rounded-b-xl">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border font-medium text-gray-800 hover:bg-gray-100 w-full sm:w-auto"
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-red-700 text-white font-medium hover:bg-red-800 w-full sm:w-auto"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Emergency Alert"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
