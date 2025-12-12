"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, FileWarning, ShieldCheck } from "lucide-react";
import { FaFileImage, FaCheck } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function ReportIncident() {
  const [anonymous, setAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [addedType, setAddedType] = useState(""); // for modal display
  const [fileError, setFileError] = useState(""); // file size error

  const [form, setForm] = useState({
    complaintType: "",
    name: "",
    phone: "",
    email: "",
    victimName: "",
    victimAge: "",
    address: "",
    district: "",
    description: "",
    files: [],
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      let digits = value.replace(/\D/g, "");
      if (digits.length > 11) digits = digits.slice(0, 11);
      const formatted = digits.length > 4 ? `${digits.slice(0, 4)}-${digits.slice(4)}` : digits;
      setForm(prev => ({ ...prev, phone: formatted }));
      return;
    }

    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Handle file selection with size validation
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const maxSize = 100 * 1024 * 1024; // 100 MB

    const oversizedFiles = files.filter(file => file.size > maxSize);
    if (oversizedFiles.length > 0) {
      setFileError("Your image size is greater than 100 MB");
      return;
    } else {
      setFileError("");
    }

    setForm(prev => ({ ...prev, files }));
  };

  // Validate form fields
  const validateForm = () => {
    if (!form.complaintType) return "Please select complaint type.";
    if (!anonymous) {
      if (!form.name) return "Name is required.";
      if (!form.phone) return "Phone is required.";
      if (!/^(03\d{2}-\d{7})$/.test(form.phone)) return "Enter valid mobile number (03xx-xxxxxxx).";
      if (!form.email) return "Email is required.";
      if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) return "Enter a valid email address.";
    }
    if (!form.victimName) return "Victim name is required.";
    if (!form.victimAge) return "Victim age is required.";
    if (!form.address) return "Address is required.";
    if (!form.district) return "District is required.";
    if (!form.description) return "Description is required.";
    if (fileError) return fileError;
    return null;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) return alert(error);

    setLoading(true);
    try {
      const data = new FormData();
      data.append("complaintType", form.complaintType);
      data.append("anonymous", anonymous);
      if (!anonymous) {
        data.append("name", form.name);
        data.append("phone", form.phone);
        data.append("email", form.email);
      }
      data.append("victimName", form.victimName);
      data.append("victimAge", form.victimAge);
      data.append("address", form.address);
      data.append("district", form.district);
      data.append("description", form.description);
      form.files.forEach(file => data.append("files", file));

      await apiRequest("/reports/createReport", {
        method: "POST",
        data,
        formData: true,
        includeAuth: true,
      });

      setAddedType(form.complaintType);
      setSuccessModal(true);

      // Reset form
      setForm({
        complaintType: "",
        name: "",
        phone: "",
        email: "",
        victimName: "",
        victimAge: "",
        address: "",
        district: "",
        description: "",
        files: [],
      });
      setAnonymous(false);
      setFileError("");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error submitting complaint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16 relative">
      {/* Header */}
      <div className="mx-4 sm:mx-10 mt-2 max-w-6xl rounded-lg bg-red-700 text-white py-8 sm:py-10 text-center flex flex-col items-center">
        <div className="flex items-center gap-2">
          <FileWarning className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          <h1 className="text-2xl sm:text-3xl font-bold">Report a Concern</h1>
        </div>
        <p className="mt-2 text-gray-200 text-sm sm:text-base">Your report will be handled confidentially</p>
      </div>

      {/* Info */}
      <div className="max-w-3xl mx-auto mt-5 px-4 text-gray-700 flex items-start gap-2">
        <ShieldCheck className="w-5 h-5 text-red-700 mt-0.5 shrink-0" />
        <p className="text-sm leading-relaxed">
          All information provided will be kept confidential. You can choose to remain anonymous. For emergencies, please call <strong>1121</strong>.
        </p>
      </div>

      {/* Form */}
      <div className="flex justify-center px-4">
        <div className="w-full max-w-3xl bg-white mt-6 sm:mt-8 p-5 sm:p-6 rounded-xl shadow-md">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">Complaint Details</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Complaint Type */}
            <div>
              <label className="font-medium text-sm sm:text-base">Type of Complaint <span className="text-red-700">*</span></label>
              <select name="complaintType" value={form.complaintType} onChange={handleChange} required className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base">
                <option value="">Select complaint type</option>
                <option value="Child Abuse">Child Abuse</option>
                <option value="Harassment">Harassment</option>
                <option value="Neglect">Neglect</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Anonymous */}
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={anonymous} onChange={() => setAnonymous(!anonymous)} className="w-5 h-5"/>
              <label className="font-medium text-sm sm:text-base">Submit complaint anonymously</label>
            </div>

            {/* Personal Info */}
            {!anonymous && <>
              <div>
                <label className="font-medium text-sm sm:text-base">Your Name <span className="text-red-700">*</span></label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
              </div>
              <div>
                <label className="font-medium text-sm sm:text-base">Your Mobile <span className="text-red-700">*</span></label>
                <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="03xx-xxxxxxx" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
              </div>
              <div>
                <label className="font-medium text-sm sm:text-base">Your Email <span className="text-red-700">*</span></label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter email" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
              </div>
            </>}

            {/* Victim Info */}
            <div>
              <label className="font-medium text-sm sm:text-base">Victim Name <span className="text-red-700">*</span></label>
              <input type="text" name="victimName" value={form.victimName} onChange={handleChange} placeholder="Enter victim name" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
            </div>

            <div>
              <label className="font-medium text-sm sm:text-base">Victim Age <span className="text-red-700">*</span></label>
              <select name="victimAge" value={form.victimAge} onChange={handleChange} className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base">
                <option value="">Select age</option>
                {[...Array(20)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                <option value="Above 20">Above 20</option>
              </select>
            </div>

            <div>
              <label className="font-medium text-sm sm:text-base">Location / Address <span className="text-red-700">*</span></label>
              <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="Enter location" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
            </div>

            <div>
              <label className="font-medium text-sm sm:text-base">District <span className="text-red-700">*</span></label>
              <input type="text" name="district" value={form.district} onChange={handleChange} placeholder="Enter district" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
            </div>

            <div>
              <label className="font-medium text-sm sm:text-base">Detailed Description <span className="text-red-700">*</span></label>
              <textarea name="description" value={form.description} onChange={handleChange} rows="5" placeholder="Provide detailed info" className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"/>
            </div>

            {/* File Upload */}
            <div className="flex flex-col gap-1">
              <label className="font-medium text-sm sm:text-base flex items-center gap-2"><FaFileImage className="text-red-700"/> Evidence (optional)</label>
              <input type="file" accept="image/*" multiple onChange={handleFileChange} className="mt-1"/>
              {form.files.length > 0 && <p className="text-xs text-gray-500 mt-1">{form.files.length} file(s) selected</p>}
              {fileError && <p className="text-xs text-red-600 mt-1">{fileError}</p>}
              <p className="text-xs text-gray-600">(max: 100 MB)</p>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading} className="w-full bg-red-700 text-white py-3 rounded-lg font-semibold hover:bg-red-800 transition flex items-center justify-center gap-2 text-sm sm:text-base">
              <Send className="w-5 h-5"/>
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>
          </form>
        </div>
      </div>

      <div className="text-center mt-6">
        <Link href="/" className="text-red-700 font-medium hover:underline text-sm sm:text-base">← Back to Home</Link>
      </div>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg p-6 w-80 text-center relative">
            <FaCheck className="text-green-600 w-12 h-12 mx-auto mb-4"/>
            <h3 className="text-lg font-semibold mb-2">Success!</h3>
            <p className="text-sm text-gray-700 mb-4">Complaint of type <strong>{addedType}</strong> submitted successfully.</p>
            <button onClick={() => setSuccessModal(false)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
