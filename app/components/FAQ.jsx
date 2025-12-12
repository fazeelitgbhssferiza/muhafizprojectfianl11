"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What happens when you report a protection case to us?",
    answer:
      "We assign the case to our nearest Child Protection center and they take actions under the set laws and try to resolve the issue as soon as possible. Your complaint is forwarded as anonymous but the Muhafiz team may reach out to you for further information if needed.",
  },
  {
    question: "What is the Muhafiz App?",
    answer:
      "The Muhafiz App, also called I Am for Every Child, is developed by the Directorate of Social Welfare, Merged Districts with support from UNICEF. It helps children, parents, and caregivers access child protection and mental health services, learn to prevent protection concerns, report concerns, and learn about child rights and wellbeing.",
  },
  {
    question: "Who can use the Muhafiz App?",
    answer:
      "The app is open to everyone — children, adolescents, parents, teachers, community members, and service providers — who want to learn about protection, support those around them, report cases, or seek support for a child in need.",
  },
  {
    question: "What happens when a referral is made through the app?",
    answer:
      "When a referral is submitted, it’s directed to the nearest Child Protection Unit or relevant service provider. The team reviews the case details, contacts the child or caregiver if needed, and coordinates with the concerned departments to ensure the child receives timely protection and support.",
  },
  {
    question: "What kind of issues can be reported through the app?",
    answer:
      "You can report any concern related to child abuse, neglect, exploitation, child labour, early marriage, trafficking, or any situation where a child’s safety and wellbeing are at risk.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "Yes. All reports and personal information shared through the Muhafiz App are kept strictly confidential and handled by trained professionals following child protection and privacy standards.",
  },
  {
    question: "Can I get help or guidance without reporting a case?",
    answer:
      "Absolutely. The app includes educational materials, self-help resources, and psychosocial support tools that anyone can access to learn, cope, or seek advice without filing a formal report.",
  },
  {
    question: "Do I need internet access to use the app?",
    answer:
      "Most features, like awareness materials and reporting, require internet access. However, some educational content can be downloaded and used offline for continued learning and awareness.",
  },
  {
    question: "How can I volunteer or partner with the Muhafiz initiative?",
    answer:
      "You can express your interest through the app or contact the Directorate of Social Welfare, Merged Districts. We welcome individuals and organizations who want to work together for child protection, awareness, and community wellbeing.",
  },
  {
    question: "How can I request child protection services or an intervention through the app?",
    answer:
      "You can submit a service request directly through the Muhafiz app by selecting the type of support needed—such as psychosocial help, legal aid, or protection services. Once submitted, your request is shared with the nearest Child Protection Unit or relevant service provider, who will contact you to assess the situation and take timely action.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        FAQs
      </h1>
      <div className="space-y-3 sm:space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left flex justify-between items-center font-medium text-base sm:text-lg px-4 py-3 bg-sky-500 text-white rounded-t-lg"
            >
              {faq.question}
              <ChevronDown
                className={`ml-2 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
                size={20}
              />
            </button>

            {/* Answer */}
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden px-4 py-3 bg-white text-gray-700 text-sm sm:text-base rounded-b-lg"
                >
                  <p>{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
