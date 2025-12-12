// layout.js - SERVER COMPONENT
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Child Protection Directorate",
  description: "Social Welfare, Education & Women Empowerment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="font-sans">
      <body className="bg-gray-50 text-gray-800 flex flex-col min-h-screen overflow-x-hidden">

        {/* Sticky Navbar + Header */}
        <div className="sticky top-0 z-[150] w-full bg-white shadow-md">
          <Navbar />
          <Header />
        </div>

        {/* Main content with 0 horizontal padding */}
        <main className="flex-1 w-full max-w-[100rem] mx-auto px-0 relative z-[50]">
          {children}
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Buttons */}
        <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-3 sm:gap-4">
          <FloatingButtons />
        </div>

      </body>
    </html>
  );
}
