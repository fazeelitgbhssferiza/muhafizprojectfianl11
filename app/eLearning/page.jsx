"use client";

import React, { useState, useEffect } from "react";
import { apiRequest } from "@/app/authservice/page";
import { Clock, BookOpen, Activity, CheckCircle } from "lucide-react";

const whyChoose = [
  {
    title: "Expert Trainers",
    desc: "Learn from professionals with years of experience",
    icon: Clock,
    bgFrom: "from-blue-500",
    bgTo: "to-blue-700",
    color: "text-white",
  },
  {
    title: "Flexible Learning",
    desc: "Access courses anytime, anywhere",
    icon: Activity,
    bgFrom: "from-green-500",
    bgTo: "to-green-700",
    color: "text-white",
  },
  {
    title: "Comprehensive Modules",
    desc: "Courses designed to cover important topics",
    icon: BookOpen,
    bgFrom: "from-pink-500",
    bgTo: "to-pink-700",
    color: "text-white",
  },
  {
    title: "Certification",
    desc: "Earn verified certificates",
    icon: CheckCircle,
    bgFrom: "from-yellow-400",
    bgTo: "to-yellow-600",
    color: "text-white",
  },
];

export default function ElearningPage() {
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [successModal, setSuccessModal] = useState(false);

  const [formData, setFormData] = useState({
    coursename: "",
    sname: "",
    fname: "",
    cnic: "",
    whatsapp: "",
    email: "",
    address: "",
    duration: "",
    level: "Beginner",
    modules: 5,
  });

  // ---------------- FETCH COURSES ----------------
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await apiRequest("/courses", {
          method: "GET",
          includeAuth: false,
        });

        let list = [];
        if (Array.isArray(response)) list = response;
        else if (Array.isArray(response?.courses)) list = response.courses;
        else if (Array.isArray(response?.data)) list = response.data;
        else if (Array.isArray(response?.data?.courses)) list = response.data.courses;

        setCourses(list);
      } catch (error) {
        console.error("Failed to fetch courses:", error);
        setCourses([]);
      } finally {
        setLoadingCourses(false);
      }
    };

    fetchCourses();
  }, []);

  // ---------------- INPUT CHANGE ----------------
  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "cnic") {
      value = value.replace(/\D/g, "");
      if (value.length > 5 && value.length <= 12)
        value = value.replace(/^(\d{5})(\d+)/, "$1-$2");
      if (value.length > 12)
        value = value.replace(/^(\d{5})-(\d{7})(\d+)/, "$1-$2-$3");
      if (value.length > 15) value = value.slice(0, 15);
    }

    if (name === "whatsapp") {
      value = value.replace(/\D/g, "");
      if (value.length > 4 && value.length <= 11)
        value = value.replace(/^(\d{4})(\d+)/, "$1-$2");
      if (value.length > 12) value = value.slice(0, 12);
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ---------------- SELECT COURSE AUTO-FILL ----------------
  const handleCourseSelect = (e) => {
    const selectedCourse = e.target.value;
    const course = courses.find((c) => c.coursename === selectedCourse);

    setFormData((prev) => ({
      ...prev,
      coursename: selectedCourse,
      duration: course?.duration || "",
      modules: course?.modules || 5,
      level: course?.level || "Beginner",
    }));
  };

  // ---------------- SUBMIT FIXED (FORMDATA WORKS) ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        fd.append(key, value);
      });

      console.log("Submitting Enrollment:");
      for (let p of fd.entries()) console.log(p[0], p[1]);

      const response = await apiRequest("/enrollments/createEnrollment", {
        method: "POST",
        data: fd,          // ✅ FIXED
        formData: true,    // ✅ REQUIRED
        includeAuth: false,
      });

      console.log("Enrollment response:", response);
      setSuccessModal(true);

      setFormData({
        coursename: "",
        sname: "",
        fname: "",
        cnic: "",
        whatsapp: "",
        email: "",
        address: "",
        duration: "",
        level: "Beginner",
        modules: 5,
      });
    } catch (error) {
      console.error("Enrollment failed:", error);
      alert("❌ Failed to submit enrollment. Check console.");
    }
  };

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* SUCCESS MODAL */}
      {successModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl text-center shadow-xl max-w-sm">
            <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-3" />
            <h2 className="text-2xl font-bold mb-2">Enrollment Successful!</h2>
            <p className="text-gray-600 mb-4">
              Your enrollment has been recorded successfully.
            </p>
            <button
              onClick={() => setSuccessModal(false)}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-12 text-center px-4">
        <h1 className="text-4xl font-bold text-white">Build Your Skills</h1>
        <p className="text-white text-lg mt-2">
          Online courses and training programs for child protection professionals
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Why Choose Our e-Learning Platform?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {whyChoose.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl flex flex-col items-center text-center gap-4"
              >
                <div
                  className={`rounded-full w-16 h-16 flex items-center justify-center bg-gradient-to-br ${item.bgFrom} ${item.bgTo}`}
                >
                  <Icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* COURSES LIST */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">Available Courses</h2>
        {loadingCourses ? (
          <p className="text-center">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-center">No courses available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, i) => {
              const bg = [
                "bg-gradient-to-br from-white to-sky-300",
                "bg-gradient-to-br from-white to-green-300",
                "bg-gradient-to-br from-white to-pink-200",
                "bg-gradient-to-br from-white to-yellow-200",
              ][i % 4];

              return (
                <div key={i} className={`p-6 rounded-2xl shadow ${bg}`}>
                  <h3 className="font-bold text-lg">{course.coursename}</h3>
                  <p className="text-sm">{course.desc || "—"}</p>
                  <div className="text-sm mt-2">
                    <p>
                      <Clock className="inline w-4 h-4 mr-1" /> Duration:{" "}
                      {course.duration}
                    </p>
                    <p>
                      <Activity className="inline w-4 h-4 mr-1" /> Level:{" "}
                      {course.level}
                    </p>
                    <p>
                      <BookOpen className="inline w-4 h-4 mr-1" /> Modules:{" "}
                      {course.modules}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ENROLLMENT FORM */}
      <section className="py-12 max-w-2xl mx-auto px-4 bg-white rounded-xl shadow mt-12">
        <h2 className="text-2xl font-bold text-center mb-6">Enrollment Form</h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="font-semibold">Select Course</label>
          <select
            name="coursename"
            required
            value={formData.coursename}
            onChange={handleCourseSelect}
            className="p-2 border rounded-md"
          >
            <option value="">Select a Course</option>
            {courses.map((c) => (
              <option key={c._id} value={c.coursename}>
                {c.coursename}
              </option>
            ))}
          </select>

          {[
            { name: "sname", label: "Student Name" },
            { name: "fname", label: "Father Name" },
            { name: "cnic", label: "CNIC", placeholder: "12345-1234567-1" },
            { name: "whatsapp", label: "WhatsApp", placeholder: "0300-1234567" },
            { name: "email", label: "Email", type: "email" },
            { name: "address", label: "Address" },
          ].map((f, i) => (
            <div key={i}>
              <label className="font-semibold">{f.label}</label>
              <input
                type={f.type || "text"}
                name={f.name}
                value={formData[f.name]}
                onChange={handleChange}
                required
                placeholder={f.placeholder}
                className="p-2 border rounded-md w-full"
              />
            </div>
          ))}

          <label className="font-semibold">Course Duration</label>
          <input
            type="text"
            name="duration"
            value={formData.duration}
            readOnly
            className="p-2 border rounded-md bg-gray-100"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Submit Enrollment
          </button>
        </form>
      </section>
    </div>
  );
}
