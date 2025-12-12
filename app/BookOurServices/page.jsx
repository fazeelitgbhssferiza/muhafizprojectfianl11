"use client";

import { useState } from "react";
import {
  FaPhoneAlt,
  FaCalendarCheck,
  FaUserAlt,
  FaMapMarkerAlt,
  FaClipboardList,
  FaWhatsapp,
  FaGraduationCap,
  FaIdCard,
  FaCheck,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import { locationData } from "./locationData.jsx";
import { apiRequest } from "../authservice/page.jsx";

export default function BookOurServices() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    fname: "",
    cnic: "",
    phone: "",
    whatsapp: "",
    qualification: "",
    service: "",
    tehsil: "",
    district: "",
    division: "",
    province: "",
    address: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false); // ✅ modal state

  const handleChange = (e) => {
    const { name, value } = e.target;

    // CNIC format
    const formatCNIC = (val) => {
      let numeric = val.replace(/\D/g, "").slice(0, 13);
      if (numeric.length > 5 && numeric.length <= 12) {
        numeric = numeric.slice(0, 5) + "-" + numeric.slice(5);
      } else if (numeric.length > 12) {
        numeric =
          numeric.slice(0, 5) +
          "-" +
          numeric.slice(5, 12) +
          "-" +
          numeric.slice(12);
      }
      return numeric;
    };

    // Phone format
    const formatPhone = (val) => {
      let num = val.replace(/\D/g, "").slice(0, 11);
      if (num.length > 4) {
        num = num.slice(0, 4) + "-" + num.slice(4);
      }
      return num;
    };

    switch (name) {
      case "cnic":
        return setForm((p) => ({ ...p, cnic: formatCNIC(value) }));
      case "phone":
        return setForm((p) => ({ ...p, phone: formatPhone(value) }));
      case "whatsapp":
        return setForm((p) => ({ ...p, whatsapp: formatPhone(value) }));
      case "province":
        return setForm((p) => ({
          ...p,
          province: value,
          division: "",
          district: "",
          tehsil: "",
        }));
      case "division":
        return setForm((p) => ({ ...p, division: value, district: "", tehsil: "" }));
      case "district":
        return setForm((p) => ({ ...p, district: value, tehsil: "" }));
      default:
        return setForm((p) => ({ ...p, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await apiRequest("/bookings/createBooking", {
        method: "POST",
        data: form,
      });

      // Show success modal
      setSuccessModal(true);

      // Reset form
      setForm({
        name: "",
        fname: "",
        cnic: "",
        phone: "",
        whatsapp: "",
        qualification: "",
        service: "",
        address: "",
        province: "",
        division: "",
        district: "",
        tehsil: "",
      });
      setMessage("");
    } catch (error) {
      console.error("Booking Error:", error);
      alert("An error occurred while submitting your request.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalOk = () => {
    setSuccessModal(false);
  };

  /** Dynamic Location Dropdowns **/
  const provinceList = locationData.province;
  const divisionList =
    form.province ? locationData.province[form.province].division : {};
  const districtList =
    form.division
      ? locationData.province[form.province].division[form.division].district
      : {};
  const tehsilList =
    form.district
      ? districtList[form.district].tehsil
      : [];

  const services = [
    {
      title: "Child Counseling",
      icon: (
        <div className="bg-blue-600 p-4 rounded-full inline-flex items-center justify-center">
          <FaUserAlt className="text-white text-2xl" />
        </div>
      ),
      desc: "Professional emotional support for children.",
    },
    {
      title: "Emergency Helpline",
      icon: (
        <div className="bg-red-600 p-4 rounded-full inline-flex items-center justify-center">
          <FaPhoneAlt className="text-white text-2xl" />
        </div>
      ),
      desc: "Immediate emergency assistance.",
    },
    {
      title: "Awareness Workshops",
      icon: (
        <div className="bg-yellow-500 p-4 rounded-full inline-flex items-center justify-center">
          <FaClipboardList className="text-white text-2xl" />
        </div>
      ),
      desc: "Training & awareness sessions.",
    },
    {
      title: "On-Site Support",
      icon: (
        <div className="bg-green-600 p-4 rounded-full inline-flex items-center justify-center">
          <FaMapMarkerAlt className="text-white text-2xl" />
        </div>
      ),
      desc: "Team visit at your location.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Title Card */}
      <div className="bg-sky-500 text-white rounded-xl p-6 text-center shadow-lg mb-10">
        <h1 className="text-3xl font-bold">Book Our Services</h1>
        <p className="mt-2 text-sm sm:text-base">
          Choose a service or submit booking form.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6 mb-16">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border shadow-md hover:shadow-xl transition text-center"
          >
            <div className="flex justify-center mb-4">{s.icon}</div>
            <h3 className="text-blue-700 font-semibold text-lg">{s.title}</h3>
            <p className="text-gray-600 text-sm mt-1">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="bg-white shadow-lg p-6 sm:p-8 rounded-xl border max-w-xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-blue-800 mb-6 text-center">
          Request a Service
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaUserAlt className="text-blue-600" /> Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          {/* Father's Name */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaUserAlt className="text-blue-600" /> Father's Name *
            </label>
            <input
              type="text"
              name="fname"
              required
              value={form.fname}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          {/* CNIC */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaIdCard className="text-blue-600" /> CNIC / B-Form *
            </label>
            <input
              type="text"
              name="cnic"
              required
              value={form.cnic}
              onChange={handleChange}
              placeholder="XXXXX-XXXXXXX-X"
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaPhoneAlt className="text-blue-600" /> Phone Number *
            </label>
            <input
              type="text"
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="03XX-XXXXXXX"
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          {/* WhatsApp */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaWhatsapp className="text-green-600" /> WhatsApp Number *
            </label>
            <input
              type="text"
              name="whatsapp"
              required
              value={form.whatsapp}
              onChange={handleChange}
              placeholder="03XX-XXXXXXX"
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          {/* Qualification */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaGraduationCap className="text-purple-600" /> Qualification *
            </label>
            <select
              name="qualification"
              required
              value={form.qualification}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            >
              <option value="">Select Qualification</option>
              <option value="Matric">Matric</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Graduate">Graduate</option>
              <option value="Post-Graduate">Post-Graduate</option>
            </select>
          </div>

          {/* Service */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaClipboardList className="text-indigo-600" /> Select Service *
            </label>
            <select
              name="service"
              required
              value={form.service}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            >
              <option value="">Select Service</option>
              <option value="Child Counseling">Child Counseling</option>
              <option value="Emergency Helpline">Emergency Helpline</option>
              <option value="Awareness Workshop">Awareness Workshop</option>
              <option value="On-Site Support">On-Site Support</option>
            </select>
          </div>

          {/* Address */}
          <div>
            <label className="font-medium flex items-center gap-1">
              <FaMapMarkerAlt className="text-red-600" /> Address *
            </label>
            <input
              type="text"
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          {/* Location Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Province */}
            <div>
              <label className="font-medium">Province</label>
              <select
                name="province"
                value={form.province}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 mt-1"
              >
                <option value="">Select Province</option>
                {Object.entries(provinceList).map(([key, pv]) => (
                  <option value={key} key={key}>
                    {pv.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Division */}
            <div>
              <label className="font-medium">Division</label>
              <select
                name="division"
                value={form.division}
                onChange={handleChange}
                disabled={!form.province}
                className="w-full border rounded-lg px-3 py-2 mt-1"
              >
                <option value="">Select Division</option>
                {form.province &&
                  Object.entries(divisionList).map(([key, dv]) => (
                    <option value={key} key={key}>
                      {dv.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className="font-medium">District</label>
              <select
                name="district"
                value={form.district}
                onChange={handleChange}
                disabled={!form.division}
                className="w-full border rounded-lg px-3 py-2 mt-1"
              >
                <option value="">Select District</option>
                {form.division &&
                  Object.entries(districtList).map(([key, ds]) => (
                    <option value={key} key={key}>
                      {ds.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Tehsil */}
            <div>
              <label className="font-medium">Tehsil</label>
              <select
                name="tehsil"
                value={form.tehsil}
                onChange={handleChange}
                disabled={!form.district}
                className="w-full border rounded-lg px-3 py-2 mt-1"
              >
                <option value="">Select Tehsil</option>
                {form.district &&
                  tehsilList.map((t, i) => (
                    <option value={t} key={i}>
                      {t}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white font-semibold py-3 rounded hover:bg-blue-600 transition flex items-center justify-center gap-2"
          >
            <FaCalendarCheck />
            {loading ? "Submitting..." : "Submit Booking Request"}
          </button>

          {/* Message */}
          {message && (
            <p className="text-center mt-3 text-green-600 font-medium">
              {message}
            </p>
          )}
        </form>
      </div>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center space-y-4">
            <div className="text-green-600 text-4xl flex justify-center">
              <FaCheck />
            </div>
            <p className="text-gray-700 font-semibold">
              Booking Submitted Successfully!
            </p>
            <button
              onClick={handleModalOk}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <FaCheck /> OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
