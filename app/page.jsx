"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  CheckCircle,
  Layers,
  Activity,
  BookOpen,
  Target,
  Eye,
  Phone,
  ShieldAlert,
  FileText,
  GraduationCap,
  FileWarning,
  MapPin,
  Calendar,
  Heart,
} from "lucide-react";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ActivitiesCarousel from "./ActivitiesCarousel/page";
import FAQ from "./components/FAQ";
import SafetyTips from "./SafetyTips/page";
import ChildRightsContent from "./ChildRightsContent/page";
import ParentalSupport from "./ParentalSupport/page";

// Make sure images exist in public/images
const slides = [
  { title: "Women Empowerment", text: "Every child deserves a safe and nurturing environment", image: "/images/slide1.jpeg" },
  { title: "Emergency Response", text: "Empowering children through accessible learning", image: "/images/slide2.jpeg" },
  { title: "Supporting your mental health and wellbeing ", text: "Supporting women's dignity and independence", image: "/images/slide3.jpeg" },
  { title: "Community Support", text: "Building stronger, safer communities together", image: "/images/slide4.jpeg" },
  { title: "Quality Education for All", text: "24/7 support for children in need", image: "/images/slide5.jpeg" },
  { title: "Quality Education for All", text: "24/7 support for children in need", image: "/images/slide6.jpeg" },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="font-sans">

      {/* Hero Slider */}
      <div className="w-full relative">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true }}
          loop
          className="w-full"
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[75vh]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  style={{ objectFit: "cover" }} // responsive cover
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 100vw"
                  priority={i === 0} // preload first slide
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 bg-black/30">
                  <h2 className="text-xl sm:text-3xl md:text-5xl font-bold mb-2 sm:mb-4 text-white drop-shadow-lg">
                    {slide.title}
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-6 text-white drop-shadow">
                    {slide.text}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-wrap justify-center">
                    <Link
                      href="/ReportIncident"
                      className="bg-white text-sky-700 px-5 py-2 sm:px-6 sm:py-3 rounded-md font-semibold"
                    >
                      Report a Concern
                    </Link>
                    <Link
                      href="tel:1021"
                      className="border border-white px-5 py-2 sm:px-6 sm:py-3 rounded-md text-white"
                    >
                      Call 1021
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* QUICK LINKS — UPDATED: CARD COLOR = ICON COLOR */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-sky-50 to-sky-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4">Quick Links</h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-4">
            Comprehensive support and protection services for children, families, and communities.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: GraduationCap, title: "Learn & Stay Aware", bg: "bg-blue-500", href: "/LearningHub" },
              { icon: BookOpen, title: "Connect Our Services", bg: "bg-teal-500", href: "/ConnectSupport" },
              { icon: GraduationCap, title: "Build Your Skills", bg: "bg-teal-500", href: "/eLearning" },
              { icon: FileWarning, title: "Report a Concern", bg: "bg-pink-500", href: "/ReportIncident" },
              { icon: Layers, title: "Book Our Services", bg: "bg-purple-500", href: "/BookOurServices" },
              { icon: MapPin, title: "Find Service Near You", bg: "bg-green-500", href: "/FindServices" },    
              { icon: Heart, title: "Mental Wellbeing Support", bg: "bg-pink-500", href: "/MentalSupport" },          
              { icon: FileText, title: "Helpline", bg: "bg-red-500", href: "/Helpline" },
            ].map((service, idx) => (
              <Link
                key={idx}
                href={service.href}
                className={`${service.bg} p-6 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-white flex flex-col items-center gap-3`}
              >
                <div className="rounded-lg w-12 h-12 flex items-center justify-center bg-white/20">
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h4 className="font-semibold text-sm sm:text-lg">{service.title}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* Stats Section */}
      <section className="py-10 sm:py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-6 text-center px-4 sm:px-0">
          {[
            { icon: Users, count: "73,000+", label: "Accessed IEC material" },
            { icon: CheckCircle, count: "10000+", label: "Childern ,Adolescents,Caregivers,and service Providers Accessed Awareness Resources" },
            { icon: Layers, count: "23498++", label: "Training Requested" },
            { icon: Activity, count: "23498+", label: "Training Delivered" },
            { icon: Activity, count: "23498+", label: "Access to Psychological Support Services " },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-3 bg-white p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-sky-100 rounded-full w-12 h-12 flex items-center justify-center">
                <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-sky-700" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-sky-700">{stat.count}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <ActivitiesCarousel />


      {/* Mission & Vision Section */}
      <section className="py-12 sm:py-16 bg-gray-50 tm-2 mb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-6 sm:gap-10 md:grid-cols-2 ">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "Every child ,everywhere, is safe ,protected, and able to reache their full potential in a nurturing environment free from violence ,abuse , and neglect.",
              borderColor: "border-green-500",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To strengthen child protection and prevention systems in Khyber Pakhtunkha by connecting children, caregivers , and communities to essential services, knowledge ,and support through innovation , awarness, and coordincated action.",
              borderColor: "border-pink-500",
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-l-4 ${item.borderColor} bg-sky-500`}
            >
              <div className="flex items-center justify-center gap-3 mb-2 ">
                <div className="flex-shrink-0 rounded-full w-16 h-16 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-white text-sm sm:text-base md:text-base text-justify">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Awareness */}
      <section className="ml-6 max-w-7xl py-8 sm:py-12 bg-sky-500 text-white text-center rounded-lg mr-4">
        <h3 className="text-2xl sm:text-2xl md:text-3xl font-bold text-red-700 mb-3 sm:mb-4">SpeakUp</h3>
        <p className="text-2xl font-bold sm:text-base bm-2">If you see a child in distress—on the street, at school, or online—don’t look away. Report concerns through the I Am for Every Child / Muhafiz app and connect them to help. Together, we can make our communities safe and protective for every child.</p>

      </section>

      {/* Mission & Vision Section */}
      <section className="py-12 sm:py-16 bg-gray-100 tm-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center bm-4 max-w-6xl mx-auto px-4 sm:px-6 text-center mb-8 ">
          <h2 className="text-2xl items-center sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-green-700">Why Support Us!</h2>
          <p className="text-2xl font-bold sm:text-base">Protecting children today, building safer communities tomorrow, together for a Brighter Future.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-6 sm:gap-10 md:grid-cols-2 ">
          {[
            {
              icon: Target,
              title: "Mobile Child Protection Unit",
              text: "The CP Van brings protection services directly to the communities. It helps connect vulnerable children and families with trained social workers and psychologists. The mobile  van leaves that no child unseen, unheard, or unsupported.",
              borderColor: "border-green-500",
            },
            {
              icon: Eye,
              title: "Become a Child Protection Volunteer ",
              text: "Change starts with people who care. Become part of our volunteer network and help spread awareness, support families, and build safer spaces for children. Whether you’re a student, teacher, health worker, or community leader — your voice and action can make a lasting difference. Together, we can protect every child",
              borderColor: "border-pink-500",
            }
            ,
            {
              icon: Eye,
              title: "Become a Social Protection Worker ",
              text: "If you are a student of Psychology or Social Work, join us for internships to learn protection skills directly from our experts. We offer 3-, 6-, and 9-months internship programs culminating in a certificate from Department of Social Welfare.",
              borderColor: "border-pink-500",
            }
            ,
            {
              icon: Eye,
              title: "Come Work with Us ",
              text: "If you want to make your institutes (schools, colleges, universities, offices) safe for children, women and the most vulnerable, invite our team to help you in capacity building of your staff through seminars, workshops, and training sessions.",
              borderColor: "border-pink-500",
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-l-4 ${item.borderColor} bg-sky-500`}
            >
              <div className="flex items-center justify-center gap-3 mb-2 ">
                <div className="flex-shrink-0 rounded-full w-16 h-16 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-white text-sm sm:text-base md:text-base text-justify">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <SafetyTips />
      <ChildRightsContent />
      <ParentalSupport />
      <FAQ />
      {/* Emergency Section */}
      <section className="ml-10 max-w-6xl py-8 sm:py-12 bg-red-700 text-white text-center rounded-lg mt-8">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">In Case of Emergency</h3>
        <p className="text-sm sm:text-base">If a child is in immediate danger, contact emergency services:</p>
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 flex-wrap">
          <p className="flex items-center gap-2 border border-white rounded px-3 py-1 text-sm sm:text-base">
            <Phone /> Childline: 1121
          </p>
          <p className="flex items-center gap-2 border border-white rounded px-3 py-1 text-sm sm:text-base">
            <ShieldAlert /> Police: 15
          </p>
          <Link
            href="/ReportIncident"
            className="mt-3 sm:mt-0 inline-flex items-center gap-2 bg-white text-red-700 px-4 sm:px-6 py-2 rounded font-semibold text-sm sm:text-base hover:bg-gray-100 transition-all"
          >
            <FileText /> File Online Report
          </Link>
        </div>
      </section>

    </div>
  );
}
