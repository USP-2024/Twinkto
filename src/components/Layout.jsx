import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Layout({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  // Apply/remove dark mode class on the <html> tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="w-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-purple-600 dark:text-purple-300">
          TwinkTo
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/home" className="text-gray-700 dark:text-gray-200 hover:underline">Home</Link>
          <Link to="/explore" className="text-gray-700 dark:text-gray-200 hover:underline">Explore</Link>
          <Link to="/profile" className="text-gray-700 dark:text-gray-200 hover:underline">Profile</Link>
          <Link to="/professional" className="text-gray-700 dark:text-gray-200 hover:underline">Professional</Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-400 to-blue-400 text-white font-medium shadow hover:scale-105 transition"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}

