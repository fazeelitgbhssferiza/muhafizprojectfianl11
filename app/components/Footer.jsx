"use client";

import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    { name: "Helpline", href: "/Helpline" },
    { name: "Learning Hub", href: "/LearningHub" },
    { name: "Report an Issue", href: "/ReportIncident" },
    { name: "Track Complaint", href: "/TrackComplaint" },
    { name: "News Updates", href: "/NewsUpdates" },
  ];

  return (
    <footer className="bg-sky-900 text-sky-100 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-3 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold mb-3 text-lg">Contact Info</h4>
          <p>📧 <a href="mailto:pm.swdfata@gmail.com" className="hover:text-white transition-colors">pm.swdfata@gmail.com</a></p>
          <p className="font-bold mt-2">Address:</p>
          <p className="text-sm">
            Directorate of Social Welfare, Special Education & Women Empowerment, Child Protection, Merged Districts, Government of Khyber Pakhtunkhwa
          </p>
          <p className="mt-4 font-bold">Office Hours:</p>
          <p className="text-sm">Mon–Fri: 9:00 AM – 5:00 PM</p>
          <p className="text-sm">Sat: 9:00 AM – 1:00 PM</p>
          <p className="text-sm">Sun: Closed</p>
        </div>

        {/* Emergency Contacts */}
        <div>
          <h4 className="font-bold mb-3 text-lg">Emergency Contacts</h4>
          <p>📞 Childline: 1098</p>
          <p>📞 Police: 15</p>
          <p>📞 Ambulance: 1122</p>
          <p>📞 Women Helpline: 1043</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center mt-8 text-xs text-sky-200">
        © 2025 Child Protection Directorate - Merged Districts. All rights reserved. <br />
        Government of Khyber Pakhtunkhwa | Developed by <span className="text-white font-semibold">IT Department</span>
      </div>
    </footer>
  );
}
