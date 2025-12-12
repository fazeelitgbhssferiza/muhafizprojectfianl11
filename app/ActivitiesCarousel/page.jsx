"use client";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ActivitiesCarousel() {
  const carousals = [
    {
      title: "Universal Children Day 2024",
      paragraph: "Transforming Lives from the Streets: Healing the Innocence Harmed",
      article: "In celebrating Universal Children Day 2024, aims to promotes a rights-based understanding of street children’s lives and challenges the stigma they face. Through art, theatre, and open dialogue, children shared their stories, hopes, and dreams, reminding society of their strength and potential. The event also brought together government, civil society, and service providers to strengthen collaboration and ensure every child is protected, valued, and given the chance to thrive.",
      images: ["/images/image1.jpeg", "/images/image2.JPG", "/images/image3.JPG"],
    },
    {
      title: "INTEGRATED SPORTS, THEATRE AND ARTS’ ACTIVITIES FOCUSED ON CREATIVE HEALING, INCLUSION, RESILIENCE",
      paragraph: "Diwali sport gala Celebration with Children",
      article: "This activity brought together children from different communities to celebrate Diwali 2025 through sports, theatre, and art. The event promoted inclusion, cultural harmony, and creative healing by giving children space to play, express, and connect beyond differences. Through shared performances and creative expression, it highlighted the values of unity, respect, and resilience — showing that every child deserves joy, belonging, and celebration.",
      images: ["/images/image4.JPG", "/images/image5.JPG", "/images/image6.jpg"],
    },
  ];

  const [index, setIndex] = useState(0);

  const handleNext = () => setIndex((prev) => (prev + 1) % carousals.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + carousals.length) % carousals.length);

  return (
   <div className="w-full items-center max-w-7xl mx-auto p-2 bg-gray-100 text-white h-auto tm-2 mb-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
       <h2 className="text-2xl items-center sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-black">Current Activities</h2>
      </div>
      <div className="flex justify-between items-center mb-4 gap-2 sm:gap-4 flex-wrap">
        <button
          onClick={handlePrev}
          className="px-3 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white w-full sm:w-auto flex items-center justify-center gap-2"
        >
          <FaArrowLeft /> Prev
        </button>
        <button
          onClick={handleNext}
          className="px-3 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white w-full sm:w-auto flex items-center justify-center gap-2"
        >
          Next <FaArrowRight />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="bg-yellow-600 shadow-xl rounded-2xl p-4 sm:p-6 text-white"
        >
          <h2 className="text-2xl sm:text-xl font-bold mb-2">{carousals[index].title}</h2>
          <p className="text-white mb-2 text-sm sm:text-base">{carousals[index].paragraph}</p>
          <p className="text-white mb-6 text-sm sm:text-base">{carousals[index].article}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
  {carousals[index].images.map((img, i) => (
    <div
      key={i}
      className="
        relative w-full 
        h-[320px]        /* Increased height on mobile */
        sm:h-[260px]     /* Medium height on tablets */
        md:h-[300px]     /* Larger images on mid screens */
        lg:h-[260px]     /* Balanced height on desktop */
        xl:h-[300px]     /* Large desktop */
        rounded-xl overflow-hidden shadow-md
      "
    >
      <Image src={img} alt="Activity Image" fill className="object-cover" />
    </div>
  ))}
</div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}